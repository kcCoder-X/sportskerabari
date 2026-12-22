"use client";

import { useParams } from "next/navigation";
import { Loader2, MapPin, CalendarClock, Package, Users, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useMyBooking } from "@/hooks/use-bookings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingStatusBadge } from "@/components/booking/booking-status-badge";
import { formatDateTime, titleCase } from "@/lib/utils";

const timeline = ["PENDING", "APPROVED", "ASSIGNED", "COMPLETED"] as const;

export default function CustomerBookingDetailPage() {
  const params = useParams<{ id: string }>();
  const { data: booking, isLoading, isError } = useMyBooking(params.id);

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError || !booking) {
    return <p className="text-destructive">Unable to load this booking.</p>;
  }

  const isTerminalNegative = booking.status === "REJECTED" || booking.status === "CANCELLED";
  const currentStepIndex = timeline.indexOf(booking.status as (typeof timeline)[number]);

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href="/dashboard/customer/bookings" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent">
        <ArrowLeft className="h-4 w-4" /> Back to bookings
      </Link>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{booking.eventTitle}</h1>
        <BookingStatusBadge status={booking.status} />
      </div>

      {!isTerminalNegative && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              {timeline.map((step, idx) => (
                <div key={step} className="flex-1 flex flex-col items-center text-center">
                  <div
                    className={`h-3 w-3 rounded-full mb-2 ${
                      idx <= currentStepIndex ? "bg-accent" : "bg-muted"
                    }`}
                  />
                  <span className={`text-xs ${idx <= currentStepIndex ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                    {titleCase(step)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {booking.status === "REJECTED" && booking.rejectionReason && (
        <Card className="border-destructive">
          <CardContent className="p-5 text-sm">
            <p className="font-medium text-destructive mb-1">Booking Rejected</p>
            <p className="text-muted-foreground">{booking.rejectionReason}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Booking Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-muted-foreground" /> {booking.venue}
          </div>
          <div className="flex items-center gap-3">
            <CalendarClock className="h-4 w-4 text-muted-foreground" /> {formatDateTime(booking.requestedDate)}
            {booking.durationHours && ` · ${booking.durationHours}h`}
          </div>
          {booking.packageType && (
            <div className="flex items-center gap-3">
              <Package className="h-4 w-4 text-muted-foreground" /> {booking.packageType} Package
            </div>
          )}
          <div className="flex items-center gap-3">
            <span className="h-4 w-4 flex items-center justify-center text-muted-foreground">#</span>
            {titleCase(booking.sportType)}
          </div>
          {booking.specialRequirements && (
            <div className="pt-2 border-t">
              <p className="text-muted-foreground mb-1">Special Requirements</p>
              <p>{booking.specialRequirements}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {booking.assignments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4" /> Your Crew
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {booking.assignments.map((a) => (
              <div key={a.id} className="flex items-center justify-between text-sm border-b last:border-0 pb-2 last:pb-0">
                <span className="font-medium">{a.teamMemberName}</span>
                <span className="text-muted-foreground">{a.assignedRole ?? "Crew Member"}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
