package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.SportType;
import jakarta.validation.constraints.*;

import java.time.Instant;
import java.util.UUID;

public record CreateBookingRequest(

        UUID eventId, // optional link to an existing event

        @NotNull SportType sportType,

        @NotBlank @Size(max = 255) String eventTitle,

        @NotBlank @Size(max = 255) String venue,

        @NotNull @Future(message = "Requested date must be in the future") Instant requestedDate,

        @Min(1) @Max(48) Integer durationHours,

        @Size(max = 100) String packageType,

        @Size(max = 2000) String specialRequirements
) {}
