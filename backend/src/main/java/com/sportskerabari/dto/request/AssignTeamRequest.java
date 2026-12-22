package com.sportskerabari.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;
import java.util.UUID;

public record AssignTeamRequest(
        @NotEmpty List<@Valid Assignment> assignments
) {
    public record Assignment(
            @NotNull UUID teamMemberId,
            String assignedRole
    ) {}
}
