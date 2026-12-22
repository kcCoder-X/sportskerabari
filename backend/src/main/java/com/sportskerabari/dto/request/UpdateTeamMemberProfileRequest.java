package com.sportskerabari.dto.request;

import jakarta.validation.constraints.Size;

public record UpdateTeamMemberProfileRequest(
        @Size(max = 255) String fullName,
        @Size(max = 50) String phone,
        @Size(max = 500) String address,
        @Size(max = 2000) String bio
) {}
