package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.AvailabilityStatus;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;

public record UpdateAvailabilityRequest(
        @NotNull AvailabilityStatus status,
        String currentLocation,
        Instant expectedAvailableTime,
        String note
) {}
