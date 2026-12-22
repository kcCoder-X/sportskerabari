package com.sportskerabari.service.impl;

import com.sportskerabari.entity.Booking;
import com.sportskerabari.entity.User;
import com.sportskerabari.service.NotificationService;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.time.format.DateTimeFormatter;
import java.time.ZoneId;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailNotificationServiceImpl implements NotificationService {

    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;

    @Value("${app.mail.from}")
    private String fromAddress;

    @Value("${app.frontend.base-url}")
    private String frontendBaseUrl;

    @Override
    @Async("notificationExecutor")
    public void sendTeamMemberApplicationReceived(User applicant) {
        Context ctx = baseContext();
        ctx.setVariable("name", applicant.getFullName());
        send(applicant.getEmail(), "Application received - SportsKerabari",
                "email/team-member-application-received", ctx);
    }

    @Override
    @Async("notificationExecutor")
    public void sendTeamMemberApproved(User user) {
        Context ctx = baseContext();
        ctx.setVariable("name", user.getFullName());
        ctx.setVariable("loginUrl", frontendBaseUrl + "/login");
        send(user.getEmail(), "You're approved! Welcome to the SportsKerabari team",
                "email/team-member-approved", ctx);
    }

    @Override
    @Async("notificationExecutor")
    public void sendTeamMemberRejected(User user, String reason) {
        Context ctx = baseContext();
        ctx.setVariable("name", user.getFullName());
        ctx.setVariable("reason", reason);
        send(user.getEmail(), "Update on your SportsKerabari application",
                "email/team-member-rejected", ctx);
    }

    @Override
    @Async("notificationExecutor")
    public void sendBookingReceived(Booking booking) {
        Context ctx = bookingContext(booking);
        send(booking.getCustomer().getEmail(), "Booking request received - SportsKerabari",
                "email/booking-received", ctx);
    }

    @Override
    @Async("notificationExecutor")
    public void sendBookingApproved(Booking booking) {
        Context ctx = bookingContext(booking);
        send(booking.getCustomer().getEmail(), "Your booking has been approved!",
                "email/booking-approved", ctx);
    }

    @Override
    @Async("notificationExecutor")
    public void sendBookingRejected(Booking booking) {
        Context ctx = bookingContext(booking);
        ctx.setVariable("reason", booking.getRejectionReason());
        send(booking.getCustomer().getEmail(), "Update on your SportsKerabari booking",
                "email/booking-rejected", ctx);
    }

    @Override
    @Async("notificationExecutor")
    public void sendBookingAssigned(Booking booking) {
        Context ctx = bookingContext(booking);
        ctx.setVariable("crewSize", booking.getAssignments().size());
        send(booking.getCustomer().getEmail(), "Your crew has been assigned - SportsKerabari",
                "email/booking-assigned", ctx);
    }

    @Override
    @Async("notificationExecutor")
    public void sendCrewAssignmentNotice(User teamMember, Booking booking, String assignedRole) {
        Context ctx = bookingContext(booking);
        ctx.setVariable("memberName", teamMember.getFullName());
        ctx.setVariable("assignedRole", assignedRole);
        send(teamMember.getEmail(), "New event assignment - SportsKerabari",
                "email/crew-assignment-notice", ctx);
    }

    private Context bookingContext(Booking booking) {
        Context ctx = baseContext();
        ctx.setVariable("customerName", booking.getCustomer().getFullName());
        ctx.setVariable("eventTitle", booking.getEventTitle());
        ctx.setVariable("venue", booking.getVenue());
        ctx.setVariable("sportType", booking.getSportType());
        ctx.setVariable("requestedDate", DateTimeFormatter.ofPattern("dd MMM yyyy, HH:mm")
                .withZone(ZoneId.systemDefault()).format(booking.getRequestedDate()));
        ctx.setVariable("trackingUrl", frontendBaseUrl + "/dashboard/customer/bookings/" + booking.getId());
        return ctx;
    }

    private Context baseContext() {
        Context ctx = new Context();
        ctx.setVariable("brand", "SportsKerabari");
        return ctx;
    }

    private void send(String to, String subject, String template, Context context) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromAddress);
            helper.setTo(to);
            helper.setSubject(subject);
            String html = templateEngine.process(template, context);
            helper.setText(html, true);
            mailSender.send(message);
        } catch (Exception ex) {
            // Notification failures must never break the calling business transaction.
            log.error("Failed to send email [{}] to {}: {}", template, to, ex.getMessage());
        }
    }
}
