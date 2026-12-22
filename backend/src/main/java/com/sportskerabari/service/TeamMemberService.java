package com.sportskerabari.service;

import com.sportskerabari.dto.request.*;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.dto.response.TeamMemberAdminResponse;
import com.sportskerabari.dto.response.TeamMemberResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface TeamMemberService {

    // Public
    List<TeamMemberResponse> listActiveTeamMembers();

    TeamMemberResponse getActiveTeamMemberById(UUID id);

    // Self-service (authenticated TEAM_MEMBER)
    TeamMemberResponse getOwnProfile();

    TeamMemberResponse updateOwnProfile(UpdateTeamMemberProfileRequest request);

    TeamMemberResponse updateOwnAvailability(UpdateAvailabilityRequest request);

    TeamMemberResponse uploadOwnProfileImage(MultipartFile file);

    // Admin
    List<TeamMemberAdminResponse> listAllTeamMembers();

    List<TeamMemberAdminResponse> listPendingApplications();

    MessageResponse approveApplication(UUID userId, ApproveTeamMemberRequest request);

    MessageResponse rejectApplication(UUID userId, RejectApplicationRequest request);

    TeamMemberAdminResponse adminUpdateTeamMember(UUID userId, AdminUpdateTeamMemberRequest request);

    void deactivateTeamMember(UUID userId);
}
