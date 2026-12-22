package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.EventStatus;
import com.sportskerabari.entity.enums.SportType;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public record UpdateEventRequest(
        @Size(max = 255) String title,
        SportType sportType,
        @Size(max = 5000) String description,
        @Size(max = 255) String venue,
        Instant eventDate,
        EventStatus status
) {}
