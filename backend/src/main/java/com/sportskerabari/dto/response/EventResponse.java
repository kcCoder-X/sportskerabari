package com.sportskerabari.dto.response;

import com.sportskerabari.entity.enums.EventStatus;
import com.sportskerabari.entity.enums.SportType;

import java.time.Instant;
import java.util.UUID;

public record EventResponse(
        UUID id,
        String title,
        SportType sportType,
        String description,
        String venue,
        Instant eventDate,
        EventStatus status,
        Instant createdAt
) {}
