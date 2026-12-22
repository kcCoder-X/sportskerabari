package com.sportskerabari.dto.request;

import jakarta.validation.constraints.*;

public record RegisterCustomerRequest(

        @NotBlank @Email @Size(max = 255)
        String email,

        @NotBlank @Size(min = 8, max = 100,
                message = "Password must be between 8 and 100 characters")
        String password,

        @NotBlank @Size(max = 255)
        String fullName,

        @Size(max = 50)
        String phone
) {}
