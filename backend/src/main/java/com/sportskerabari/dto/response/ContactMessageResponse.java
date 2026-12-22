package com.sportskerabari.dto.response;

import com.sportskerabari.entity.enums.MessageStatus;

import java.time.Instant;
import java.util.UUID;

public record ContactMessageResponse(
        UUID id,
        String name,
        String email,
        String phone,
        String subject,
        String message,
        MessageStatus status,
        Instant createdAt
) {}
