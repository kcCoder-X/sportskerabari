package com.sportskerabari.service.impl;

import com.sportskerabari.dto.request.LoginRequest;
import com.sportskerabari.dto.request.RegisterCustomerRequest;
import com.sportskerabari.dto.request.RegisterTeamMemberRequest;
import com.sportskerabari.dto.response.AuthResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.dto.response.UserSummaryResponse;
import com.sportskerabari.entity.RefreshToken;
import com.sportskerabari.entity.TeamMemberProfile;
import com.sportskerabari.entity.User;
import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.entity.enums.AuthProvider;
import com.sportskerabari.entity.enums.AvailabilityStatus;
import com.sportskerabari.entity.enums.Role;
import com.sportskerabari.exception.AccountNotActiveException;
import com.sportskerabari.exception.BadRequestException;
import com.sportskerabari.exception.DuplicateResourceException;
import com.sportskerabari.exception.UnauthorizedException;
import com.sportskerabari.repository.RefreshTokenRepository;
import com.sportskerabari.repository.TeamMemberProfileRepository;
import com.sportskerabari.repository.UserRepository;
import com.sportskerabari.security.UserPrincipal;
import com.sportskerabari.security.jwt.JwtTokenProvider;
import com.sportskerabari.service.AuthService;
import com.sportskerabari.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final TeamMemberProfileRepository teamMemberProfileRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public AuthResponse registerCustomer(RegisterCustomerRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        User user = User.builder()
                .email(request.email())
                .passwordHash(passwordEncoder.encode(request.password()))
                .fullName(request.fullName())
                .phone(request.phone())
                .role(Role.CUSTOMER)
                .authProvider(AuthProvider.LOCAL)
                .accountStatus(AccountStatus.ACTIVE)
                .active(true)
                .emailVerified(false)
                .build();
        user = userRepository.save(user);

        return issueTokenPair(user);
    }

    @Override
    @Transactional
    public MessageResponse registerTeamMember(RegisterTeamMemberRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        User user = User.builder()
                .email(request.email())
                .passwordHash(passwordEncoder.encode(request.password()))
                .fullName(request.fullName())
                .phone(request.phone())
                .role(Role.TEAM_MEMBER)
                .authProvider(AuthProvider.LOCAL)
                .accountStatus(AccountStatus.PENDING_APPROVAL)
                .active(true)
                .emailVerified(false)
                .build();
        user = userRepository.save(user);

        TeamMemberProfile profile = TeamMemberProfile.builder()
                .user(user)
                .requestedJobTitle(request.requestedJobTitle())
                .address(request.address())
                .availabilityStatus(AvailabilityStatus.OFFLINE)
                .build();
        teamMemberProfileRepository.save(profile);

        notificationService.sendTeamMemberApplicationReceived(user);

        return new MessageResponse(
                "Application submitted successfully. You will be notified by email once an admin reviews it."
        );
    }

    @Override
    @Transactional
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

        if (user.getAuthProvider() != AuthProvider.LOCAL) {
            throw new BadRequestException("This account uses Google sign-in. Please continue with Google.");
        }

        if (user.getAccountStatus() == AccountStatus.PENDING_APPROVAL) {
            throw new AccountNotActiveException(
                    "Your application is still under review. We'll email you once it's approved.");
        }
        if (user.getAccountStatus() == AccountStatus.REJECTED) {
            throw new AccountNotActiveException("Your application was not approved. " +
                    (user.getRejectionReason() != null ? user.getRejectionReason() : ""));
        }
        if (user.getAccountStatus() == AccountStatus.SUSPENDED || !user.isActive()) {
            throw new AccountNotActiveException("This account has been suspended. Please contact support.");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);

        return issueTokenPair(user);
    }

    @Override
    @Transactional
    public AuthResponse refresh(String rawRefreshToken) {
        String hash = sha256(rawRefreshToken);
        RefreshToken stored = refreshTokenRepository.findByTokenHash(hash)
                .orElseThrow(() -> new UnauthorizedException("Invalid refresh token"));

        if (stored.isRevoked() || stored.getExpiresAt().isBefore(Instant.now())) {
            throw new UnauthorizedException("Refresh token expired or revoked. Please log in again.");
        }

        User user = stored.getUser();

        // Rotate: revoke the old token, issue a fresh pair.
        stored.setRevoked(true);
        refreshTokenRepository.save(stored);

        return issueTokenPair(user);
    }

    @Override
    @Transactional
    public void logout(String rawRefreshToken) {
        String hash = sha256(rawRefreshToken);
        refreshTokenRepository.findByTokenHash(hash).ifPresent(token -> {
            token.setRevoked(true);
            refreshTokenRepository.save(token);
        });
    }

    @Override
    @Transactional(readOnly = true)
    public UserSummaryResponse getCurrentUser() {
        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new UnauthorizedException("User not found"));
        return toSummary(user);
    }

    private AuthResponse issueTokenPair(User user) {
        UserPrincipal principal = UserPrincipal.create(user);
        String accessToken = tokenProvider.generateAccessToken(principal, user.getRole().name());
        String rawRefreshToken = tokenProvider.generateRawRefreshToken();

        RefreshToken refreshToken = RefreshToken.builder()
                .user(user)
                .tokenHash(sha256(rawRefreshToken))
                .expiresAt(Instant.now().plusMillis(tokenProvider.getRefreshTokenExpiryMs()))
                .revoked(false)
                .build();
        refreshTokenRepository.save(refreshToken);

        return AuthResponse.of(accessToken, rawRefreshToken, toSummary(user));
    }

    private UserSummaryResponse toSummary(User user) {
        return new UserSummaryResponse(
                user.getId(), user.getEmail(), user.getFullName(),
                user.getRole(), user.getAccountStatus(), user.getProfileImageUrl()
        );
    }

    private String sha256(String raw) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return Base64.getEncoder().encodeToString(digest.digest(raw.getBytes()));
        } catch (Exception e) {
            throw new IllegalStateException("Unable to hash token", e);
        }
    }
}
