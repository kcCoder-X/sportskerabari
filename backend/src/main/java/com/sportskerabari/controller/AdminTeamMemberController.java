package com.sportskerabari.controller;

import com.sportskerabari.dto.request.AdminUpdateTeamMemberRequest;
import com.sportskerabari.dto.request.ApproveTeamMemberRequest;
import com.sportskerabari.dto.request.RejectApplicationRequest;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.dto.response.TeamMemberAdminResponse;
import com.sportskerabari.service.TeamMemberService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/team-members")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminTeamMemberController {

    private final TeamMemberService teamMemberService;

    @GetMapping
    public ResponseEntity<List<TeamMemberAdminResponse>> listAll() {
        return ResponseEntity.ok(teamMemberService.listAllTeamMembers());
    }

    @GetMapping("/pending")
    public ResponseEntity<List<TeamMemberAdminResponse>> listPending() {
        return ResponseEntity.ok(teamMemberService.listPendingApplications());
    }

    @PatchMapping("/{id}/approve")
    public ResponseEntity<MessageResponse> approve(@PathVariable UUID id,
                                                     @RequestBody(required = false) ApproveTeamMemberRequest request) {
        ApproveTeamMemberRequest body = request != null ? request : new ApproveTeamMemberRequest(null);
        return ResponseEntity.ok(teamMemberService.approveApplication(id, body));
    }

    @PatchMapping("/{id}/reject")
    public ResponseEntity<MessageResponse> reject(@PathVariable UUID id,
                                                    @Valid @RequestBody RejectApplicationRequest request) {
        return ResponseEntity.ok(teamMemberService.rejectApplication(id, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeamMemberAdminResponse> update(@PathVariable UUID id,
                                                            @Valid @RequestBody AdminUpdateTeamMemberRequest request) {
        return ResponseEntity.ok(teamMemberService.adminUpdateTeamMember(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deactivate(@PathVariable UUID id) {
        teamMemberService.deactivateTeamMember(id);
        return ResponseEntity.ok(new MessageResponse("Team member deactivated"));
    }
}
