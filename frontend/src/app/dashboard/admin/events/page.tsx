"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import { useAdminEvents, useCreateEvent, useDeleteEvent } from "@/hooks/use-admin-events";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDateTime, titleCase } from "@/lib/utils";
import { sportTypeOptions } from "@/schemas/booking";
import type { SportType } from "@/types/enums";

export default function AdminEventsPage() {
  const { data: events, isLoading } = useAdminEvents();
  const createEvent = useCreateEvent();
  const deleteEvent = useDeleteEvent();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [sportType, setSportType] = useState<SportType | "">("");
  const [venue, setVenue] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [description, setDescription] = useState("");

  const resetForm = () => {
    setTitle(""); setSportType(""); setVenue(""); setEventDate(""); setDescription("");
  };

  const handleCreate = async () => {
    if (!title.trim() || !sportType) {
      toast.error("Title and sport are required");
      return;
    }
    try {
      await createEvent.mutateAsync({
        title,
        sportType,
        venue: venue || undefined,
        description: description || undefined,
        eventDate: eventDate ? new Date(eventDate).toISOString() : undefined,
      });
      toast.success("Event created");
      resetForm();
      setShowForm(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to create event"));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteEvent.mutateAsync(id);
      toast.success("Event deleted");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to delete event"));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Events</h1>
          <p className="text-muted-foreground">Create and manage streaming events and tournaments.</p>
        </div>
        <Button onClick={() => setShowForm((s) => !s)}>
          <PlusCircle className="h-4 w-4" /> {showForm ? "Cancel" : "New Event"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader><CardTitle className="text-base">Create Event</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Sport</Label>
                <Select value={sportType} onValueChange={(v) => setSportType(v as SportType)}>
                  <SelectTrigger><SelectValue placeholder="Select sport" /></SelectTrigger>
                  <SelectContent>
                    {sportTypeOptions.map((s) => (
                      <SelectItem key={s} value={s}>{titleCase(s)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Venue</Label>
                <Input value={venue} onChange={(e) => setVenue(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Date & Time</Label>
                <Input type="datetime-local" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Description</Label>
              <Textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <Button onClick={handleCreate} disabled={createEvent.isPending}>
              {createEvent.isPending ? "Creating..." : "Create Event"}
            </Button>
          </CardContent>
        </Card>
      )}

      {isLoading && <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>}

      {events && events.length === 0 && <p className="text-muted-foreground py-8">No events yet.</p>}

      <div className="grid gap-4">
        {events?.map((event) => (
          <Card key={event.id}>
            <CardContent className="p-5 flex items-start justify-between">
              <div>
                <p className="font-semibold">{event.title}</p>
                <p className="text-sm text-muted-foreground">
                  {titleCase(event.sportType)} {event.venue && `· ${event.venue}`}
                </p>
                {event.eventDate && <p className="text-sm text-muted-foreground">{formatDateTime(event.eventDate)}</p>}
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{titleCase(event.status)}</Badge>
                <Button size="icon" variant="ghost" onClick={() => handleDelete(event.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
