package com.sportskerabari.repository;

import com.sportskerabari.entity.BookingAssignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface BookingAssignmentRepository extends JpaRepository<BookingAssignment, UUID> {
    List<BookingAssignment> findByBookingId(UUID bookingId);

    List<BookingAssignment> findByTeamMemberId(UUID teamMemberId);

    void deleteByBookingIdAndTeamMemberId(UUID bookingId, UUID teamMemberId);
}
