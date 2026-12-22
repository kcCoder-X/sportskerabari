"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
  updateAvailabilitySchema,
  type UpdateAvailabilityFormValues,
  availabilityStatusOptions,
} from "@/schemas/profile";
import { useOwnProfile, useUpdateOwnAvailability } from "@/hooks/use-profile";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getApiErrorMessage } from "@/lib/api-client";
import { titleCase } from "@/lib/utils";

export default function TeamAvailabilityPage() {
  const { data: profile, isLoading } = useOwnProfile();
  const updateAvailability = useUpdateOwnAvailability();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UpdateAvailabilityFormValues>({ resolver: zodResolver(updateAvailabilitySchema) });

  const status = watch("status");

  useEffect(() => {
    if (profile) {
      reset({
        status: profile.availabilityStatus,
        currentLocation: profile.currentLocation ?? "",
        expectedAvailableTime: profile.expectedAvailableTime
          ? profile.expectedAvailableTime.slice(0, 16)
          : "",
        note: "",
      });
    }
  }, [profile, reset]);

  const onSubmit = async (values: UpdateAvailabilityFormValues) => {
    try {
      await updateAvailability.mutateAsync(values);
      toast.success("Availability updated");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to update availability"));
    }
  };

  if (isLoading || !profile) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Availability</h1>
        <p className="text-muted-foreground">Keep your status current so admins know when you're free.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Update Status</CardTitle>
          <CardDescription>Changes are logged and visible to admins immediately.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(v) => setValue("status", v as typeof status)}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {availabilityStatusOptions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {titleCase(s)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.status && <p className="text-sm text-destructive">{errors.status.message}</p>}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="currentLocation">Current Streaming Location</Label>
              <Input id="currentLocation" placeholder="e.g. Dasharath Stadium" {...register("currentLocation")} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="expectedAvailableTime">Expected Available Time</Label>
              <Input id="expectedAvailableTime" type="datetime-local" {...register("expectedAvailableTime")} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="note">Note (optional)</Label>
              <Textarea id="note" rows={3} placeholder="Any context for the admin team" {...register("note")} />
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Update Availability"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
