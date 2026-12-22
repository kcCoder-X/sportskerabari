"use client";

import Link from "next/link";
import { Loader2, PlusCircle } from "lucide-react";
import { useMyBookings } from "@/hooks/use-bookings";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookingStatusBadge } from "@/components/booking/booking-status-badge";
import { formatDateTime, titleCase } from "@/lib/utils";

export default function CustomerBookingsPage() {
  const { data: bookings, isLoading, isError } = useMyBookings();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <Button asChild variant="accent">
          <Link href="/booking">
            <PlusCircle className="h-4 w-4" /> New Booking
          </Link>
        </Button>
      </div>

      {isLoading && (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {isError && <p className="text-destructive">Unable to load your bookings right now.</p>}

      {bookings && bookings.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center text-muted-foreground">
            No bookings yet.{" "}
            <Link href="/booking" className="text-accent hover:underline">
              Submit your first request
            </Link>
            .
          </CardContent>
        </Card>
      )}

      {bookings && bookings.length > 0 && (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <Link key={booking.id} href={`/dashboard/customer/bookings/${booking.id}`}>
              <Card className="hover:border-accent transition-colors">
                <CardContent className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">{booking.eventTitle}</p>
                    <p className="text-sm text-muted-foreground">
                      {titleCase(booking.sportType)} &middot; {booking.venue}
                    </p>
                    <p className="text-sm text-muted-foreground">{formatDateTime(booking.requestedDate)}</p>
                  </div>
                  <BookingStatusBadge status={booking.status} />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
