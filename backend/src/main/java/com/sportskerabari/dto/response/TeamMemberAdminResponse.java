package com.sportskerabari.dto.response;

import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.entity.enums.AvailabilityStatus;
import com.sportskerabari.entity.enums.JobTitle;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record TeamMemberAdminResponse(
        UUID id,
        String fullName,
        String email,
        String phone,
        AccountStatus accountStatus,
        JobTitle requestedJobTitle,
        JobTitle jobTitle,
        String address,
        LocalDate joinedSince,
        AvailabilityStatus availabilityStatus,
        String currentLocation,
        Instant expectedAvailableTime,
        String profileImageUrl,
        Instant appliedAt
) {}
