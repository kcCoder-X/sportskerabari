"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Mail } from "lucide-react";
import { useAdminMessages, useUpdateMessageStatus } from "@/hooks/use-admin-messages";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDateTime, titleCase } from "@/lib/utils";
import type { MessageStatus } from "@/types/enums";

const statusFilters: (MessageStatus | "ALL")[] = ["ALL", "NEW", "READ", "RESPONDED", "ARCHIVED"];

const badgeVariant: Record<MessageStatus, "warning" | "secondary" | "success" | "outline"> = {
  NEW: "warning",
  READ: "secondary",
  RESPONDED: "success",
  ARCHIVED: "outline",
};

export default function AdminMessagesPage() {
  const [filter, setFilter] = useState<MessageStatus | "ALL">("ALL");
  const { data: messages, isLoading } = useAdminMessages(filter === "ALL" ? undefined : filter);
  const updateStatus = useUpdateMessageStatus();

  const handleStatusChange = async (id: string, status: MessageStatus) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success("Message updated");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to update message"));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Contact Messages</h1>
        <p className="text-muted-foreground">Messages submitted through the public contact form.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {statusFilters.map((s) => (
          <Button key={s} size="sm" variant={filter === s ? "accent" : "outline"} onClick={() => setFilter(s)}>
            {s === "ALL" ? "All" : titleCase(s)}
          </Button>
        ))}
      </div>

      {isLoading && <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>}

      {messages && messages.length === 0 && <p className="text-muted-foreground py-8">No messages found.</p>}

      <div className="space-y-4">
        {messages?.map((message) => (
          <Card key={message.id}>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" /> {message.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{message.email} {message.phone && `· ${message.phone}`}</p>
                  {message.subject && <p className="text-sm font-medium mt-1">{message.subject}</p>}
                </div>
                <Badge variant={badgeVariant[message.status]}>{titleCase(message.status)}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{message.message}</p>
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-xs text-muted-foreground">{formatDateTime(message.createdAt)}</span>
                <div className="flex gap-2">
                  {message.status !== "READ" && (
                    <Button size="sm" variant="outline" onClick={() => handleStatusChange(message.id, "READ")}>Mark Read</Button>
                  )}
                  {message.status !== "RESPONDED" && (
                    <Button size="sm" variant="outline" onClick={() => handleStatusChange(message.id, "RESPONDED")}>Mark Responded</Button>
                  )}
                  {message.status !== "ARCHIVED" && (
                    <Button size="sm" variant="ghost" onClick={() => handleStatusChange(message.id, "ARCHIVED")}>Archive</Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
