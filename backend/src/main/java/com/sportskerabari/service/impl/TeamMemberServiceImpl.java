package com.sportskerabari.service.impl;

import com.sportskerabari.dto.request.*;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.dto.response.TeamMemberAdminResponse;
import com.sportskerabari.dto.response.TeamMemberResponse;
import com.sportskerabari.entity.AvailabilityLog;
import com.sportskerabari.entity.TeamMemberProfile;
import com.sportskerabari.entity.User;
import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.exception.BadRequestException;
import com.sportskerabari.exception.ResourceNotFoundException;
import com.sportskerabari.repository.AvailabilityLogRepository;
import com.sportskerabari.repository.TeamMemberProfileRepository;
import com.sportskerabari.repository.UserRepository;
import com.sportskerabari.security.UserPrincipal;
import com.sportskerabari.service.CloudinaryService;
import com.sportskerabari.service.NotificationService;
import com.sportskerabari.service.TeamMemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TeamMemberServiceImpl implements TeamMemberService {

    private final UserRepository userRepository;
    private final TeamMemberProfileRepository profileRepository;
    private final AvailabilityLogRepository availabilityLogRepository;
    private final CloudinaryService cloudinaryService;
    private final NotificationService notificationService;

    // ---------- Public ----------

    @Override
    @Transactional(readOnly = true)
    public List<TeamMemberResponse> listActiveTeamMembers() {
        return profileRepository.findAllActive().stream().map(this::toPublicResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public TeamMemberResponse getActiveTeamMemberById(UUID userId) {
        TeamMemberProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> ResourceNotFoundException.of("Team member", userId));
        if (profile.getUser().getAccountStatus() != AccountStatus.ACTIVE || !profile.getUser().isActive()) {
            throw ResourceNotFoundException.of("Team member", userId);
        }
        return toPublicResponse(profile);
    }

    // ---------- Self-service ----------

    @Override
    @Transactional(readOnly = true)
    public TeamMemberResponse getOwnProfile() {
        return toPublicResponse(getOwnProfileEntity());
    }

    @Override
    @Transactional
    public TeamMemberResponse updateOwnProfile(UpdateTeamMemberProfileRequest request) {
        TeamMemberProfile profile = getOwnProfileEntity();
        User user = profile.getUser();

        if (request.fullName() != null && !request.fullName().isBlank()) {
            user.setFullName(request.fullName());
        }
        if (request.phone() != null) {
            user.setPhone(request.phone());
        }
        if (request.address() != null) {
            profile.setAddress(request.address());
        }
        if (request.bio() != null) {
            profile.setBio(request.bio());
        }

        userRepository.save(user);
        profileRepository.save(profile);
        return toPublicResponse(profile);
    }

    @Override
    @Transactional
    public TeamMemberResponse updateOwnAvailability(UpdateAvailabilityRequest request) {
        TeamMemberProfile profile = getOwnProfileEntity();

        profile.setAvailabilityStatus(request.status());
        if (request.currentLocation() != null) {
            profile.setCurrentLocation(request.currentLocation());
        }
        if (request.expectedAvailableTime() != null) {
            profile.setExpectedAvailableTime(request.expectedAvailableTime());
        }
        profileRepository.save(profile);

        AvailabilityLog log = AvailabilityLog.builder()
                .teamMemberProfile(profile)
                .status(request.status())
                .location(request.currentLocation())
                .note(request.note())
                .build();
        availabilityLogRepository.save(log);

        return toPublicResponse(profile);
    }

    @Override
    @Transactional
    public TeamMemberResponse uploadOwnProfileImage(MultipartFile file) {
        TeamMemberProfile profile = getOwnProfileEntity();
        User user = profile.getUser();

        validateImageFile(file);
        CloudinaryService.UploadResult result = doUpload(file, "profiles");

        user.setProfileImageUrl(result.url());
        userRepository.save(user);

        return toPublicResponse(profile);
    }

    // ---------- Admin ----------

    @Override
    @Transactional(readOnly = true)
    public List<TeamMemberAdminResponse> listAllTeamMembers() {
        return profileRepository.findAll().stream().map(this::toAdminResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<TeamMemberAdminResponse> listPendingApplications() {
        return userRepository.findByRoleAndAccountStatus(
                        com.sportskerabari.entity.enums.Role.TEAM_MEMBER, AccountStatus.PENDING_APPROVAL)
                .stream()
                .map(u -> profileRepository.findByUserId(u.getId())
                        .orElseThrow(() -> ResourceNotFoundException.of("Team member profile", u.getId())))
                .map(this::toAdminResponse)
                .toList();
    }

    @Override
    @Transactional
    public MessageResponse approveApplication(UUID userId, ApproveTeamMemberRequest request) {
        User user = getTeamMemberUser(userId);
        TeamMemberProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> ResourceNotFoundException.of("Team member profile", userId));

        if (user.getAccountStatus() != AccountStatus.PENDING_APPROVAL) {
            throw new BadRequestException("This application has already been reviewed");
        }

        UserPrincipal admin = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        user.setAccountStatus(AccountStatus.ACTIVE);
        user.setApprovedBy(admin.getId());
        user.setApprovedAt(Instant.now());
        userRepository.save(user);

        profile.setJobTitle(request.jobTitleOverride() != null ? request.jobTitleOverride() : profile.getRequestedJobTitle());
        profile.setJoinedSince(LocalDate.now());
        profileRepository.save(profile);

        notificationService.sendTeamMemberApproved(user);

        return new MessageResponse("Team member application approved");
    }

    @Override
    @Transactional
    public MessageResponse rejectApplication(UUID userId, RejectApplicationRequest request) {
        User user = getTeamMemberUser(userId);

        if (user.getAccountStatus() != AccountStatus.PENDING_APPROVAL) {
            throw new BadRequestException("This application has already been reviewed");
        }

        user.setAccountStatus(AccountStatus.REJECTED);
        user.setRejectionReason(request.reason());
        userRepository.save(user);

        notificationService.sendTeamMemberRejected(user, request.reason());

        return new MessageResponse("Team member application rejected");
    }

    @Override
    @Transactional
    public TeamMemberAdminResponse adminUpdateTeamMember(UUID userId, AdminUpdateTeamMemberRequest request) {
        User user = getTeamMemberUser(userId);
        TeamMemberProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> ResourceNotFoundException.of("Team member profile", userId));

        if (request.jobTitle() != null) {
            profile.setJobTitle(request.jobTitle());
        }
        if (request.address() != null) {
            profile.setAddress(request.address());
        }
        if (request.active() != null) {
            user.setActive(request.active());
        }

        userRepository.save(user);
        profileRepository.save(profile);
        return toAdminResponse(profile);
    }

    @Override
    @Transactional
    public void deactivateTeamMember(UUID userId) {
        User user = getTeamMemberUser(userId);
        user.setActive(false);
        userRepository.save(user);
    }

    // ---------- helpers ----------

    private TeamMemberProfile getOwnProfileEntity() {
        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return profileRepository.findByUserId(principal.getId())
                .orElseThrow(() -> ResourceNotFoundException.of("Team member profile", principal.getId()));
    }

    private User getTeamMemberUser(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> ResourceNotFoundException.of("User", userId));
        if (user.getRole() != com.sportskerabari.entity.enums.Role.TEAM_MEMBER) {
            throw new BadRequestException("User is not a team member");
        }
        return user;
    }

    private void validateImageFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select an image to upload");
        }
        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new BadRequestException("Only image files are allowed");
        }
        if (file.getSize() > 5 * 1024 * 1024) {
            throw new BadRequestException("Image must be smaller than 5MB");
        }
    }

    private CloudinaryService.UploadResult doUpload(MultipartFile file, String folder) {
        try {
            return cloudinaryService.uploadImage(file.getBytes(), file.getOriginalFilename(), folder);
        } catch (IOException e) {
            throw new BadRequestException("Failed to read uploaded file");
        }
    }

    private TeamMemberResponse toPublicResponse(TeamMemberProfile p) {
        User u = p.getUser();
        return new TeamMemberResponse(
                u.getId(), u.getFullName(), p.getJobTitle(), u.getPhone(), u.getEmail(),
                p.getAddress(), p.getJoinedSince(), p.getAvailabilityStatus(), p.getCurrentLocation(),
                p.getExpectedAvailableTime(), u.getProfileImageUrl(), p.getBio()
        );
    }

    private TeamMemberAdminResponse toAdminResponse(TeamMemberProfile p) {
        User u = p.getUser();
        return new TeamMemberAdminResponse(
                u.getId(), u.getFullName(), u.getEmail(), u.getPhone(), u.getAccountStatus(),
                p.getRequestedJobTitle(), p.getJobTitle(), p.getAddress(), p.getJoinedSince(),
                p.getAvailabilityStatus(), p.getCurrentLocation(), p.getExpectedAvailableTime(),
                u.getProfileImageUrl(), u.getCreatedAt()
        );
    }
}
