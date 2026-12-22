package com.sportskerabari.dto.response;

import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.entity.enums.Role;

import java.util.UUID;

public record UserSummaryResponse(
        UUID id,
        String email,
        String fullName,
        Role role,
        AccountStatus accountStatus,
        String profileImageUrl
) {}
