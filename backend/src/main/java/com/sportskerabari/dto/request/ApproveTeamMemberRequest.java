package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.JobTitle;

/** jobTitleOverride is optional — if null, requestedJobTitle becomes the confirmed jobTitle. */
public record ApproveTeamMemberRequest(
        JobTitle jobTitleOverride
) {}
