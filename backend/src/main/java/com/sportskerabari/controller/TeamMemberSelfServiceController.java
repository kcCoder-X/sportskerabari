package com.sportskerabari.controller;

import com.sportskerabari.dto.request.UpdateAvailabilityRequest;
import com.sportskerabari.dto.request.UpdateTeamMemberProfileRequest;
import com.sportskerabari.dto.response.TeamMemberResponse;
import com.sportskerabari.service.TeamMemberService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/team-member")
@RequiredArgsConstructor
@PreAuthorize("hasRole('TEAM_MEMBER')")
public class TeamMemberSelfServiceController {

    private final TeamMemberService teamMemberService;

    @GetMapping("/profile")
    public ResponseEntity<TeamMemberResponse> getOwnProfile() {
        return ResponseEntity.ok(teamMemberService.getOwnProfile());
    }

    @PutMapping("/profile")
    public ResponseEntity<TeamMemberResponse> updateOwnProfile(@Valid @RequestBody UpdateTeamMemberProfileRequest request) {
        return ResponseEntity.ok(teamMemberService.updateOwnProfile(request));
    }

    @PostMapping(value = "/profile/image", consumes = "multipart/form-data")
    public ResponseEntity<TeamMemberResponse> uploadProfileImage(@RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(teamMemberService.uploadOwnProfileImage(file));
    }

    @PatchMapping("/availability")
    public ResponseEntity<TeamMemberResponse> updateAvailability(@Valid @RequestBody UpdateAvailabilityRequest request) {
        return ResponseEntity.ok(teamMemberService.updateOwnAvailability(request));
    }
}
