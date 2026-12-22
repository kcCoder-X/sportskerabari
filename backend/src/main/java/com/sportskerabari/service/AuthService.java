package com.sportskerabari.service;

import com.sportskerabari.dto.request.LoginRequest;
import com.sportskerabari.dto.request.RegisterCustomerRequest;
import com.sportskerabari.dto.request.RegisterTeamMemberRequest;
import com.sportskerabari.dto.response.AuthResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.dto.response.UserSummaryResponse;

public interface AuthService {

    AuthResponse registerCustomer(RegisterCustomerRequest request);

    MessageResponse registerTeamMember(RegisterTeamMemberRequest request);

    AuthResponse login(LoginRequest request);

    AuthResponse refresh(String rawRefreshToken);

    void logout(String rawRefreshToken);

    UserSummaryResponse getCurrentUser();
}
