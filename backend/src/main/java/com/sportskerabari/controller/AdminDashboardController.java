package com.sportskerabari.controller;

import com.sportskerabari.dto.response.DashboardStatsResponse;
import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.entity.enums.BookingStatus;
import com.sportskerabari.entity.enums.EventStatus;
import com.sportskerabari.entity.enums.MessageStatus;
import com.sportskerabari.entity.enums.Role;
import com.sportskerabari.repository.BookingRepository;
import com.sportskerabari.repository.ContactMessageRepository;
import com.sportskerabari.repository.EventRepository;
import com.sportskerabari.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/dashboard")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {

    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final ContactMessageRepository contactMessageRepository;
    private final EventRepository eventRepository;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsResponse> getStats() {
        long totalTeamMembers = userRepository.findByRole(Role.TEAM_MEMBER).size();
        long pendingApplications = userRepository.findByRoleAndAccountStatus(
                Role.TEAM_MEMBER, AccountStatus.PENDING_APPROVAL).size();

        long totalBookings = bookingRepository.findAllByOrderByCreatedAtDesc().size();
        long pendingBookings = bookingRepository.findByStatusOrderByCreatedAtDesc(BookingStatus.PENDING).size();
        long approvedBookings = bookingRepository.findByStatusOrderByCreatedAtDesc(BookingStatus.APPROVED).size();
        long assignedBookings = bookingRepository.findByStatusOrderByCreatedAtDesc(BookingStatus.ASSIGNED).size();
        long completedBookings = bookingRepository.findByStatusOrderByCreatedAtDesc(BookingStatus.COMPLETED).size();

        long newMessages = contactMessageRepository.findByStatusOrderByCreatedAtDesc(MessageStatus.NEW).size();
        long upcomingEvents = eventRepository.findByStatus(EventStatus.UPCOMING).size();

        return ResponseEntity.ok(new DashboardStatsResponse(
                totalTeamMembers, pendingApplications, totalBookings, pendingBookings,
                approvedBookings, assignedBookings, completedBookings, newMessages, upcomingEvents
        ));
    }
}
