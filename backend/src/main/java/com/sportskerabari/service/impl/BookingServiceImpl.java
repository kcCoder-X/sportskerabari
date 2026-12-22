package com.sportskerabari.service.impl;

import com.sportskerabari.dto.request.*;
import com.sportskerabari.dto.response.BookingAssignmentResponse;
import com.sportskerabari.dto.response.BookingResponse;
import com.sportskerabari.dto.response.MessageResponse;
import com.sportskerabari.entity.Booking;
import com.sportskerabari.entity.BookingAssignment;
import com.sportskerabari.entity.Event;
import com.sportskerabari.entity.User;
import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.entity.enums.BookingStatus;
import com.sportskerabari.entity.enums.Role;
import com.sportskerabari.exception.BadRequestException;
import com.sportskerabari.exception.ResourceNotFoundException;
import com.sportskerabari.repository.BookingAssignmentRepository;
import com.sportskerabari.repository.BookingRepository;
import com.sportskerabari.repository.EventRepository;
import com.sportskerabari.repository.UserRepository;
import com.sportskerabari.security.UserPrincipal;
import com.sportskerabari.service.BookingService;
import com.sportskerabari.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final BookingAssignmentRepository assignmentRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    // ---------- Customer ----------

    @Override
    @Transactional
    public BookingResponse createBooking(CreateBookingRequest request) {
        User customer = currentUser();

        Event event = null;
        if (request.eventId() != null) {
            event = eventRepository.findById(request.eventId())
                    .orElseThrow(() -> ResourceNotFoundException.of("Event", request.eventId()));
        }

        Booking booking = Booking.builder()
                .customer(customer)
                .event(event)
                .sportType(request.sportType())
                .eventTitle(request.eventTitle())
                .venue(request.venue())
                .requestedDate(request.requestedDate())
                .durationHours(request.durationHours())
                .packageType(request.packageType())
                .specialRequirements(request.specialRequirements())
                .status(BookingStatus.PENDING)
                .build();
        booking = bookingRepository.save(booking);

        notificationService.sendBookingReceived(booking);

        return toResponse(booking);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> listOwnBookings() {
        User customer = currentUser();
        return bookingRepository.findByCustomerIdOrderByCreatedAtDesc(customer.getId())
                .stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getOwnBookingById(UUID bookingId) {
        Booking booking = getOwnedBooking(bookingId);
        return toResponse(booking);
    }

    // ---------- Admin ----------

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> listAllBookings(BookingStatus status) {
        List<Booking> bookings = status != null
                ? bookingRepository.findByStatusOrderByCreatedAtDesc(status)
                : bookingRepository.findAllByOrderByCreatedAtDesc();
        return bookings.stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBookingById(UUID bookingId) {
        return toResponse(findBooking(bookingId));
    }

    @Override
    @Transactional
    public MessageResponse approveBooking(UUID bookingId, AdminBookingNoteRequest request) {
        Booking booking = findBooking(bookingId);
        requireStatus(booking, BookingStatus.PENDING, "Only pending bookings can be approved");

        booking.setStatus(BookingStatus.APPROVED);
        if (request != null && request.adminNotes() != null) {
            booking.setAdminNotes(request.adminNotes());
        }
        bookingRepository.save(booking);

        notificationService.sendBookingApproved(booking);
        return new MessageResponse("Booking approved");
    }

    @Override
    @Transactional
    public MessageResponse rejectBooking(UUID bookingId, RejectBookingRequest request) {
        Booking booking = findBooking(bookingId);
        requireStatus(booking, BookingStatus.PENDING, "Only pending bookings can be rejected");

        booking.setStatus(BookingStatus.REJECTED);
        booking.setRejectionReason(request.reason());
        bookingRepository.save(booking);

        notificationService.sendBookingRejected(booking);
        return new MessageResponse("Booking rejected");
    }

    @Override
    @Transactional
    public BookingResponse assignTeam(UUID bookingId, AssignTeamRequest request) {
        Booking booking = findBooking(bookingId);

        if (booking.getStatus() != BookingStatus.APPROVED && booking.getStatus() != BookingStatus.ASSIGNED) {
            throw new BadRequestException("Team can only be assigned to an approved booking");
        }

        UserPrincipal admin = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User adminUser = userRepository.findById(admin.getId())
                .orElseThrow(() -> ResourceNotFoundException.of("User", admin.getId()));

        for (AssignTeamRequest.Assignment a : request.assignments()) {
            User teamMember = userRepository.findById(a.teamMemberId())
                    .orElseThrow(() -> ResourceNotFoundException.of("Team member", a.teamMemberId()));
            if (teamMember.getRole() != Role.TEAM_MEMBER || teamMember.getAccountStatus() != AccountStatus.ACTIVE) {
                throw new BadRequestException("User " + teamMember.getFullName() + " is not an active team member");
            }

            boolean alreadyAssigned = booking.getAssignments().stream()
                    .anyMatch(existing -> existing.getTeamMember().getId().equals(teamMember.getId()));
            if (alreadyAssigned) {
                continue; // idempotent — skip duplicates rather than erroring on repeat calls
            }

            BookingAssignment assignment = BookingAssignment.builder()
                    .booking(booking)
                    .teamMember(teamMember)
                    .assignedRole(a.assignedRole())
                    .assignedBy(adminUser)
                    .build();
            booking.getAssignments().add(assignment);
            assignmentRepository.save(assignment);

            notificationService.sendCrewAssignmentNotice(teamMember, booking, a.assignedRole());
        }

        booking.setStatus(BookingStatus.ASSIGNED);
        booking = bookingRepository.save(booking);

        notificationService.sendBookingAssigned(booking);

        return toResponse(booking);
    }

    @Override
    @Transactional
    public MessageResponse unassignTeamMember(UUID bookingId, UUID teamMemberId) {
        Booking booking = findBooking(bookingId);
        assignmentRepository.deleteByBookingIdAndTeamMemberId(bookingId, teamMemberId);
        booking.getAssignments().removeIf(a -> a.getTeamMember().getId().equals(teamMemberId));

        if (booking.getAssignments().isEmpty() && booking.getStatus() == BookingStatus.ASSIGNED) {
            booking.setStatus(BookingStatus.APPROVED);
        }
        bookingRepository.save(booking);

        return new MessageResponse("Team member unassigned");
    }

    @Override
    @Transactional
    public MessageResponse markCompleted(UUID bookingId) {
        Booking booking = findBooking(bookingId);
        requireStatus(booking, BookingStatus.ASSIGNED, "Only assigned bookings can be marked completed");

        booking.setStatus(BookingStatus.COMPLETED);
        bookingRepository.save(booking);

        return new MessageResponse("Booking marked as completed");
    }

    @Override
    @Transactional
    public MessageResponse cancelBooking(UUID bookingId) {
        Booking booking = findBooking(bookingId);

        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        boolean isOwner = booking.getCustomer().getId().equals(principal.getId());
        boolean isAdmin = principal.getAuthorities().stream()
                .anyMatch(ga -> ga.getAuthority().equals("ROLE_ADMIN"));

        if (!isOwner && !isAdmin) {
            throw new BadRequestException("You do not have permission to cancel this booking");
        }
        if (booking.getStatus() == BookingStatus.COMPLETED || booking.getStatus() == BookingStatus.CANCELLED) {
            throw new BadRequestException("This booking cannot be cancelled");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);

        return new MessageResponse("Booking cancelled");
    }

    // ---------- helpers ----------

    private User currentUser() {
        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userRepository.findById(principal.getId())
                .orElseThrow(() -> ResourceNotFoundException.of("User", principal.getId()));
    }

    private Booking findBooking(UUID id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> ResourceNotFoundException.of("Booking", id));
    }

    private Booking getOwnedBooking(UUID id) {
        Booking booking = findBooking(id);
        User customer = currentUser();
        if (!booking.getCustomer().getId().equals(customer.getId())) {
            throw ResourceNotFoundException.of("Booking", id);
        }
        return booking;
    }

    private void requireStatus(Booking booking, BookingStatus expected, String message) {
        if (booking.getStatus() != expected) {
            throw new BadRequestException(message);
        }
    }

    private BookingResponse toResponse(Booking b) {
        List<BookingAssignmentResponse> assignments = b.getAssignments().stream()
                .map(a -> new BookingAssignmentResponse(
                        a.getId(), a.getTeamMember().getId(), a.getTeamMember().getFullName(),
                        a.getAssignedRole(), a.getAssignedAt()))
                .toList();

        return new BookingResponse(
                b.getId(), b.getCustomer().getId(), b.getCustomer().getFullName(), b.getCustomer().getEmail(),
                b.getEvent() != null ? b.getEvent().getId() : null,
                b.getSportType(), b.getEventTitle(), b.getVenue(), b.getRequestedDate(), b.getDurationHours(),
                b.getPackageType(), b.getSpecialRequirements(), b.getStatus(), b.getAdminNotes(),
                b.getRejectionReason(), assignments, b.getCreatedAt(), b.getUpdatedAt()
        );
    }
}
