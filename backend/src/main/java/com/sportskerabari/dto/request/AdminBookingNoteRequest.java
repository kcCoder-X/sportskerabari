package com.sportskerabari.dto.request;

import jakarta.validation.constraints.Size;

public record AdminBookingNoteRequest(
        @Size(max = 2000) String adminNotes
) {}
