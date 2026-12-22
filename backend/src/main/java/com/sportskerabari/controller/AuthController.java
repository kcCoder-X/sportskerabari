package com.sportskerabari.controller;

import com.sportskerabari.dto.request.LoginRequest;
import com.sportskerabari.dto.request.RefreshTokenRequest;
import com.sportskerabari.dto.request.RegisterCustomerRequest;
import com.sportskerabari.dto.request.RegisterTeamMemberRequest;
import com.sportskerabari.dto.response.AuthResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.dto.response.UserSummaryResponse;
import com.sportskerabari.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registerCustomer(@Valid @RequestBody RegisterCustomerRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerCustomer(request));
    }

    @PostMapping("/register/team-member")
    public ResponseEntity<MessageResponse> registerTeamMember(@Valid @RequestBody RegisterTeamMemberRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerTeamMember(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return ResponseEntity.ok(authService.refresh(request.refreshToken()));
    }

    @PostMapping("/logout")
    public ResponseEntity<MessageResponse> logout(@Valid @RequestBody RefreshTokenRequest request) {
        authService.logout(request.refreshToken());
        return ResponseEntity.ok(new MessageResponse("Logged out successfully"));
    }

    @GetMapping("/me")
    public ResponseEntity<UserSummaryResponse> getCurrentUser() {
        return ResponseEntity.ok(authService.getCurrentUser());
    }
}
