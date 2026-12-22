package com.sportskerabari.controller;

import com.sportskerabari.dto.response.TeamMemberResponse;
import com.sportskerabari.service.TeamMemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/public/team")
@RequiredArgsConstructor
public class PublicTeamController {

    private final TeamMemberService teamMemberService;

    @GetMapping
    public ResponseEntity<List<TeamMemberResponse>> listTeam() {
        return ResponseEntity.ok(teamMemberService.listActiveTeamMembers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamMemberResponse> getTeamMember(@PathVariable UUID id) {
        return ResponseEntity.ok(teamMemberService.getActiveTeamMemberById(id));
    }
}
