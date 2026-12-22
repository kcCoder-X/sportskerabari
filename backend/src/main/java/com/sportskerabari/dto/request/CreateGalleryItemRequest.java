package com.sportskerabari.dto.request;

import com.sportskerabari.entity.enums.SportType;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record CreateGalleryItemRequest(
        @Size(max = 255) String title,
        UUID eventId,
        SportType sportType
) {}
