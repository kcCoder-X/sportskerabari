package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.SportType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public record CreateEventRequest(
        @NotBlank @Size(max = 255) String title,
        @NotNull SportType sportType,
        @Size(max = 5000) String description,
        @Size(max = 255) String venue,
        Instant eventDate
) {}
