package com.sportskerabari.service;

import com.sportskerabari.dto.request.*;
import com.sportskerabari.dto.response.BookingResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.enums.BookingStatus;

import java.util.List;
import java.util.UUID;

public interface BookingService {

    // Customer
    BookingResponse createBooking(CreateBookingRequest request);

    List<BookingResponse> listOwnBookings();

    BookingResponse getOwnBookingById(UUID bookingId);

    // Admin
    List<BookingResponse> listAllBookings(BookingStatus status);

    BookingResponse getBookingById(UUID bookingId);

    MessageResponse approveBooking(UUID bookingId, AdminBookingNoteRequest request);

    MessageResponse rejectBooking(UUID bookingId, RejectBookingRequest request);

    BookingResponse assignTeam(UUID bookingId, AssignTeamRequest request);

    MessageResponse unassignTeamMember(UUID bookingId, UUID teamMemberId);

    MessageResponse markCompleted(UUID bookingId);

    MessageResponse cancelBooking(UUID bookingId);
}
