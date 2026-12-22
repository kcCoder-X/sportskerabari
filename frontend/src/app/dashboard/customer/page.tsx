"use client";

import Link from "next/link";
import { Loader2, PlusCircle } from "lucide-react";
import { useMyBookings } from "@/hooks/use-bookings";
import { useAuth } from "@/providers/auth-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookingStatusBadge } from "@/components/booking/booking-status-badge";
import { formatDateTime } from "@/lib/utils";

export default function CustomerDashboardPage() {
  const { user } = useAuth();
  const { data: bookings, isLoading } = useMyBookings();

  const recent = bookings?.slice(0, 5) ?? [];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.fullName}</h1>
          <p className="text-muted-foreground">Here's a snapshot of your bookings.</p>
        </div>
        <Button asChild variant="accent">
          <Link href="/booking">
            <PlusCircle className="h-4 w-4" /> New Booking
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : recent.length === 0 ? (
            <p className="text-sm text-muted-foreground py-6 text-center">
              You haven't made any bookings yet.{" "}
              <Link href="/booking" className="text-accent hover:underline">
                Book your first stream
              </Link>
              .
            </p>
          ) : (
            <div className="divide-y">
              {recent.map((booking) => (
                <Link
                  key={booking.id}
                  href={`/dashboard/customer/bookings/${booking.id}`}
                  className="flex items-center justify-between py-3 hover:bg-secondary/40 -mx-2 px-2 rounded-md transition-colors"
                >
                  <div>
                    <p className="font-medium">{booking.eventTitle}</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.venue} &middot; {formatDateTime(booking.requestedDate)}
                    </p>
                  </div>
                  <BookingStatusBadge status={booking.status} />
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
