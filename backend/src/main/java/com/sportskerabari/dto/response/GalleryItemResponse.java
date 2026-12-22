package com.sportskerabari.dto.response;

import com.sportskerabari.entity.enums.SportType;

import java.time.Instant;
import java.util.UUID;

public record GalleryItemResponse(
        UUID id,
        String title,
        String imageUrl,
        UUID eventId,
        SportType sportType,
        Instant createdAt
) {}
