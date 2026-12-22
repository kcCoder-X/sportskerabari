package com.sportskerabari.controller;

import com.sportskerabari.dto.request.AdminBookingNoteRequest;
import com.sportskerabari.dto.request.AssignTeamRequest;
import com.sportskerabari.dto.request.RejectBookingRequest;
import com.sportskerabari.dto.response.BookingResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.enums.BookingStatus;
import com.sportskerabari.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/bookings")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminBookingController {

    private final BookingService bookingService;

    @GetMapping
    public ResponseEntity<List<BookingResponse>> listBookings(
            @RequestParam(required = false) BookingStatus status) {
        return ResponseEntity.ok(bookingService.listAllBookings(status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookingResponse> getBooking(@PathVariable UUID id) {
        return ResponseEntity.ok(bookingService.getBookingById(id));
    }

    @PatchMapping("/{id}/approve")
    public ResponseEntity<MessageResponse> approve(@PathVariable UUID id,
                                                     @RequestBody(required = false) AdminBookingNoteRequest request) {
        return ResponseEntity.ok(bookingService.approveBooking(id, request));
    }

    @PatchMapping("/{id}/reject")
    public ResponseEntity<MessageResponse> reject(@PathVariable UUID id,
                                                    @Valid @RequestBody RejectBookingRequest request) {
        return ResponseEntity.ok(bookingService.rejectBooking(id, request));
    }

    @PostMapping("/{id}/assign")
    public ResponseEntity<BookingResponse> assignTeam(@PathVariable UUID id,
                                                        @Valid @RequestBody AssignTeamRequest request) {
        return ResponseEntity.ok(bookingService.assignTeam(id, request));
    }

    @DeleteMapping("/{id}/assignments/{teamMemberId}")
    public ResponseEntity<MessageResponse> unassign(@PathVariable UUID id, @PathVariable UUID teamMemberId) {
        return ResponseEntity.ok(bookingService.unassignTeamMember(id, teamMemberId));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<MessageResponse> complete(@PathVariable UUID id) {
        return ResponseEntity.ok(bookingService.markCompleted(id));
    }
}
