"use client";

import Link from "next/link";
import { Loader2, Users, CalendarCheck, Clock, MessageSquare, CalendarDays, UserCheck } from "lucide-react";
import { useDashboardStats } from "@/hooks/use-admin-dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading || !stats) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const cards = [
    { label: "Total Team Members", value: stats.totalTeamMembers, icon: Users, href: "/dashboard/admin/team-members" },
    { label: "Pending Applications", value: stats.pendingTeamMemberApplications, icon: UserCheck, href: "/dashboard/admin/team-members" },
    { label: "Pending Bookings", value: stats.pendingBookings, icon: Clock, href: "/dashboard/admin/bookings" },
    { label: "Approved Bookings", value: stats.approvedBookings, icon: CalendarCheck, href: "/dashboard/admin/bookings" },
    { label: "Assigned Bookings", value: stats.assignedBookings, icon: CalendarCheck, href: "/dashboard/admin/bookings" },
    { label: "Completed Bookings", value: stats.completedBookings, icon: CalendarCheck, href: "/dashboard/admin/bookings" },
    { label: "New Messages", value: stats.newContactMessages, icon: MessageSquare, href: "/dashboard/admin/messages" },
    { label: "Upcoming Events", value: stats.upcomingEvents, icon: CalendarDays, href: "/dashboard/admin/events" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Overview</h1>
        <p className="text-muted-foreground">A snapshot of everything happening on SportsKerabari.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}>
            <Card className="hover:border-accent transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{card.label}</CardTitle>
                <card.icon className="h-4 w-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
