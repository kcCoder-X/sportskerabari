package com.sportskerabari.dto.response;

import com.sportskerabari.entity.enums.AvailabilityStatus;
import com.sportskerabari.entity.enums.JobTitle;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record TeamMemberResponse(
        UUID id,
        String fullName,
        JobTitle jobTitle,
        String phone,
        String email,
        String address,
        LocalDate joinedSince,
        AvailabilityStatus availabilityStatus,
        String currentLocation,
        Instant expectedAvailableTime,
        String profileImageUrl,
        String bio
) {}
