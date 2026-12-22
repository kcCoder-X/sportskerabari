"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Check, X, Users } from "lucide-react";
import {
  useAdminBookings,
  useApproveBooking,
  useRejectBooking,
  useAssignTeam,
  useCompleteBooking,
} from "@/hooks/use-admin-bookings";
import { useAllTeamMembersAdmin } from "@/hooks/use-admin-team";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookingStatusBadge } from "@/components/booking/booking-status-badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDateTime, titleCase } from "@/lib/utils";
import type { BookingStatus } from "@/types/enums";

const statusFilters: (BookingStatus | "ALL")[] = ["ALL", "PENDING", "APPROVED", "ASSIGNED", "COMPLETED", "REJECTED", "CANCELLED"];

export default function AdminBookingsPage() {
  const [filter, setFilter] = useState<BookingStatus | "ALL">("ALL");
  const { data: bookings, isLoading } = useAdminBookings(filter === "ALL" ? undefined : filter);
  const { data: teamMembers } = useAllTeamMembersAdmin();
  const approve = useApproveBooking();
  const reject = useRejectBooking();
  const assignTeam = useAssignTeam();
  const complete = useCompleteBooking();

  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [selectedMemberId, setSelectedMemberId] = useState("");
  const [assignedRole, setAssignedRole] = useState("");

  const activeMembers = (teamMembers ?? []).filter((m) => m.accountStatus === "ACTIVE");

  const handleApprove = async (id: string) => {
    try {
      await approve.mutateAsync({ id });
      toast.success("Booking approved");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to approve booking"));
    }
  };

  const handleReject = async (id: string) => {
    if (!rejectReason.trim()) return toast.error("Please provide a reason");
    try {
      await reject.mutateAsync({ id, reason: rejectReason });
      toast.success("Booking rejected");
      setRejectingId(null);
      setRejectReason("");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to reject booking"));
    }
  };

  const handleAssign = async (id: string) => {
    if (!selectedMemberId) return toast.error("Select a team member");
    try {
      await assignTeam.mutateAsync({
        id,
        assignments: [{ teamMemberId: selectedMemberId, assignedRole: assignedRole || undefined }],
      });
      toast.success("Team member assigned");
      setSelectedMemberId("");
      setAssignedRole("");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to assign team member"));
    }
  };

  const handleComplete = async (id: string) => {
    try {
      await complete.mutateAsync(id);
      toast.success("Booking marked as completed");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to update booking"));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Bookings</h1>
        <p className="text-muted-foreground">Review, approve, and assign crews to booking requests.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {statusFilters.map((s) => (
          <Button key={s} size="sm" variant={filter === s ? "accent" : "outline"} onClick={() => setFilter(s)}>
            {s === "ALL" ? "All" : titleCase(s)}
          </Button>
        ))}
      </div>

      {isLoading && (
        <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      )}

      {bookings && bookings.length === 0 && <p className="text-muted-foreground py-8">No bookings found.</p>}

      <div className="space-y-4">
        {bookings?.map((booking) => (
          <Card key={booking.id}>
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">{booking.eventTitle}</p>
                  <p className="text-sm text-muted-foreground">
                    {titleCase(booking.sportType)} &middot; {booking.venue}
                  </p>
                  <p className="text-sm text-muted-foreground">{formatDateTime(booking.requestedDate)}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Customer: {booking.customerName} ({booking.customerEmail})
                  </p>
                  {booking.specialRequirements && (
                    <p className="text-sm mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground">Notes: </span>
                      {booking.specialRequirements}
                    </p>
                  )}
                </div>
                <BookingStatusBadge status={booking.status} />
              </div>

              {booking.assignments.length > 0 && (
                <div className="border-t pt-3 space-y-1">
                  <p className="text-sm font-medium flex items-center gap-2"><Users className="h-4 w-4" /> Assigned Crew</p>
                  {booking.assignments.map((a) => (
                    <p key={a.id} className="text-sm text-muted-foreground">
                      {a.teamMemberName} — {a.assignedRole ?? "Crew Member"}
                    </p>
                  ))}
                </div>
              )}

              {booking.status === "PENDING" && (
                rejectingId === booking.id ? (
                  <div className="space-y-2 border-t pt-3">
                    <textarea
                      className="w-full rounded-md border px-3 py-2 text-sm"
                      rows={2}
                      placeholder="Reason for rejection"
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Button size="sm" variant="destructive" onClick={() => handleReject(booking.id)}>Confirm Reject</Button>
                      <Button size="sm" variant="ghost" onClick={() => { setRejectingId(null); setRejectReason(""); }}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2 border-t pt-3">
                    <Button size="sm" onClick={() => handleApprove(booking.id)} disabled={approve.isPending}>
                      <Check className="h-4 w-4" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setRejectingId(booking.id)}>
                      <X className="h-4 w-4" /> Reject
                    </Button>
                  </div>
                )
              )}

              {(booking.status === "APPROVED" || booking.status === "ASSIGNED") && (
                assigningId === booking.id ? (
                  <div className="space-y-2 border-t pt-3">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <Select value={selectedMemberId} onValueChange={setSelectedMemberId}>
                        <SelectTrigger><SelectValue placeholder="Select team member" /></SelectTrigger>
                        <SelectContent>
                          {activeMembers.map((m) => (
                            <SelectItem key={m.id} value={m.id}>{m.fullName} ({m.jobTitle ? titleCase(m.jobTitle) : "—"})</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <input
                        className="h-10 rounded-md border px-3 text-sm"
                        placeholder="Role for this event (optional)"
                        value={assignedRole}
                        onChange={(e) => setAssignedRole(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleAssign(booking.id)} disabled={assignTeam.isPending}>
                        Confirm Assignment
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setAssigningId(null)}>Done</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2 border-t pt-3">
                    <Button size="sm" variant="outline" onClick={() => setAssigningId(booking.id)}>
                      <Users className="h-4 w-4" /> Assign Crew
                    </Button>
                    {booking.status === "ASSIGNED" && (
                      <Button size="sm" onClick={() => handleComplete(booking.id)} disabled={complete.isPending}>
                        Mark Completed
                      </Button>
                    )}
                  </div>
                )
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
