package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.JobTitle;
import jakarta.validation.constraints.Size;

/** Fields an admin can edit on any team member's profile. All fields optional/partial-update. */
public record AdminUpdateTeamMemberRequest(
        JobTitle jobTitle,
        @Size(max = 500) String address,
        Boolean active
) {}
