package com.sportskerabari.service;

import com.sportskerabari.entity.Booking;
import com.sportskerabari.entity.User;

public interface NotificationService {

    void sendTeamMemberApplicationReceived(User applicant);

    void sendTeamMemberApproved(User user);

    void sendTeamMemberRejected(User user, String reason);

    void sendBookingReceived(Booking booking);

    void sendBookingApproved(Booking booking);

    void sendBookingRejected(Booking booking);

    void sendBookingAssigned(Booking booking);

    void sendCrewAssignmentNotice(User teamMember, Booking booking, String assignedRole);
}
