package com.sportskerabari.dto.response;

public record DashboardStatsResponse(
        long totalTeamMembers,
        long pendingTeamMemberApplications,
        long totalBookings,
        long pendingBookings,
        long approvedBookings,
        long assignedBookings,
        long completedBookings,
        long newContactMessages,
        long upcomingEvents
) {}
