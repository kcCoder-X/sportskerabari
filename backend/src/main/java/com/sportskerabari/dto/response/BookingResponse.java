package com.sportskerabari.dto.response;

import com.sportskerabari.entity.enums.BookingStatus;
import com.sportskerabari.entity.enums.SportType;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record BookingResponse(
        UUID id,
        UUID customerId,
        String customerName,
        String customerEmail,
        UUID eventId,
        SportType sportType,
        String eventTitle,
        String venue,
        Instant requestedDate,
        Integer durationHours,
        String packageType,
        String specialRequirements,
        BookingStatus status,
        String adminNotes,
        String rejectionReason,
        List<BookingAssignmentResponse> assignments,
        Instant createdAt,
        Instant updatedAt
) {}
