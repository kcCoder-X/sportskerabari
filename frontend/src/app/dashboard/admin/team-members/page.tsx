"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Check, X } from "lucide-react";
import {
  useAllTeamMembersAdmin,
  usePendingApplications,
  useApproveApplication,
  useRejectApplication,
} from "@/hooks/use-admin-team";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AvailabilityBadge } from "@/components/team/availability-badge";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDate, titleCase } from "@/lib/utils";

export default function AdminTeamMembersPage() {
  const { data: pending, isLoading: pendingLoading } = usePendingApplications();
  const { data: all, isLoading: allLoading } = useAllTeamMembersAdmin();
  const approve = useApproveApplication();
  const reject = useRejectApplication();
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const handleApprove = async (id: string) => {
    try {
      await approve.mutateAsync({ id });
      toast.success("Application approved");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to approve application"));
    }
  };

  const handleReject = async (id: string) => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason");
      return;
    }
    try {
      await reject.mutateAsync({ id, reason: rejectReason });
      toast.success("Application rejected");
      setRejectingId(null);
      setRejectReason("");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to reject application"));
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Team Members</h1>
        <p className="text-muted-foreground">Review applications and manage your active crew.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pending Applications</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : !pending || pending.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">No pending applications.</p>
          ) : (
            <div className="space-y-4">
              {pending.map((applicant) => (
                <div key={applicant.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{applicant.fullName}</p>
                      <p className="text-sm text-muted-foreground">{applicant.email} &middot; {applicant.phone}</p>
                      {applicant.requestedJobTitle && (
                        <p className="text-sm text-accent mt-1">
                          Applying for: {titleCase(applicant.requestedJobTitle)}
                        </p>
                      )}
                      {applicant.address && <p className="text-sm text-muted-foreground">{applicant.address}</p>}
                      <p className="text-xs text-muted-foreground mt-1">Applied {formatDate(applicant.appliedAt)}</p>
                    </div>
                    <Badge variant="warning">Pending</Badge>
                  </div>

                  {rejectingId === applicant.id ? (
                    <div className="space-y-2">
                      <textarea
                        className="w-full rounded-md border px-3 py-2 text-sm"
                        rows={2}
                        placeholder="Reason for rejection"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button size="sm" variant="destructive" onClick={() => handleReject(applicant.id)} disabled={reject.isPending}>
                          Confirm Reject
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => { setRejectingId(null); setRejectReason(""); }}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleApprove(applicant.id)} disabled={approve.isPending}>
                        <Check className="h-4 w-4" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setRejectingId(applicant.id)}>
                        <X className="h-4 w-4" /> Reject
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          {allLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : !all || all.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">No team members yet.</p>
          ) : (
            <div className="divide-y">
              {all.map((member) => (
                <div key={member.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">{member.fullName}</p>
                    <p className="text-sm text-muted-foreground">
                      {member.jobTitle ? titleCase(member.jobTitle) : "—"} &middot; {member.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <AvailabilityBadge status={member.availabilityStatus} />
                    <Badge variant={member.accountStatus === "ACTIVE" ? "success" : "secondary"}>
                      {titleCase(member.accountStatus)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
