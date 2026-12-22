package com.sportskerabari.dto.response;

import java.time.Instant;
import java.util.UUID;

public record BookingAssignmentResponse(
        UUID id,
        UUID teamMemberId,
        String teamMemberName,
        String assignedRole,
        Instant assignedAt
) {}
