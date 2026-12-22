package com.sportskerabari.security.oauth2;

import com.sportskerabari.entity.User;
import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.entity.enums.AuthProvider;
import com.sportskerabari.entity.enums.Role;
import com.sportskerabari.repository.UserRepository;
import com.sportskerabari.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

/**
 * Handles the Google OAuth2 login flow. Per spec, Google login is a CUSTOMER-only entry point —
 * team members and admins never authenticate this way.
 */
@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;

    @Override
    @Transactional
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);
        Map<String, Object> attributes = oAuth2User.getAttributes();

        String providerId = (String) attributes.get("sub");
        String email = (String) attributes.get("email");
        String name = (String) attributes.get("name");
        String picture = (String) attributes.get("picture");

        if (email == null) {
            throw new OAuth2AuthenticationException("Email not provided by Google account");
        }

        User user = userRepository.findByEmail(email).orElse(null);

        if (user != null && user.getRole() != Role.CUSTOMER) {
            throw new OAuth2AuthenticationException("Google login is only available for customer accounts");
        }

        if (user == null) {
            user = User.builder()
                    .email(email)
                    .fullName(name != null ? name : email)
                    .role(Role.CUSTOMER)
                    .authProvider(AuthProvider.GOOGLE)
                    .providerId(providerId)
                    .profileImageUrl(picture)
                    .accountStatus(AccountStatus.ACTIVE)
                    .active(true)
                    .emailVerified(true)
                    .build();
            user = userRepository.save(user);
        } else if (user.getAuthProvider() == AuthProvider.LOCAL) {
            // Existing local account signing in with Google for the first time — link the accounts.
            user.setProviderId(providerId);
            user.setAuthProvider(AuthProvider.GOOGLE);
            if (user.getProfileImageUrl() == null) {
                user.setProfileImageUrl(picture);
            }
            user = userRepository.save(user);
        }

        return UserPrincipal.create(user, attributes);
    }
}
