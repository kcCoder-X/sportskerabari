package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.JobTitle;
import jakarta.validation.constraints.*;

public record RegisterTeamMemberRequest(

        @NotBlank @Email @Size(max = 255)
        String email,

        @NotBlank @Size(min = 8, max = 100)
        String password,

        @NotBlank @Size(max = 255)
        String fullName,

        @NotBlank @Size(max = 50)
        String phone,

        @NotNull(message = "Please select the role you're applying for")
        JobTitle requestedJobTitle,

        @Size(max = 500)
        String address
) {}
