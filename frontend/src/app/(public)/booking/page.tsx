"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createBookingSchema, type CreateBookingFormValues, sportTypeOptions } from "@/schemas/booking";
import { useCreateBooking } from "@/hooks/use-bookings";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { titleCase } from "@/lib/utils";
import { getApiErrorMessage } from "@/lib/api-client";
import Link from "next/link";

export default function BookingPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const createBooking = useCreateBooking();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateBookingFormValues>({
    resolver: zodResolver(createBookingSchema),
  });

  const sportType = watch("sportType");

  const onSubmit = async (values: CreateBookingFormValues) => {
    try {
      await createBooking.mutateAsync(values);
      toast.success("Booking request submitted! We'll be in touch shortly.");
      router.push("/dashboard/customer/bookings");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to submit booking. Please try again."));
    }
  };

  if (!authLoading && !user) {
    return (
      <div className="container py-24 max-w-md text-center">
        <h1 className="text-2xl font-bold mb-3">Log in to request a booking</h1>
        <p className="text-muted-foreground mb-6">
          Please log in or create a customer account to submit a streaming booking request.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/register">Create Account</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!authLoading && user && user.role !== "CUSTOMER") {
    return (
      <div className="container py-24 max-w-md text-center">
        <h1 className="text-2xl font-bold mb-3">Booking is for customer accounts</h1>
        <p className="text-muted-foreground">
          You're logged in as a {titleCase(user.role)}. Please use a customer account to submit a booking request.
        </p>
      </div>
    );
  }

  return (
    <div className="container py-16 max-w-2xl">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold mb-3">Book a Streaming Service</h1>
        <p className="text-muted-foreground">
          Tell us about your tournament and we'll assign a professional crew to cover it.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Booking Details</CardTitle>
          <CardDescription>Fields marked with * are required.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="sportType">Sport *</Label>
              <Select value={sportType} onValueChange={(v) => setValue("sportType", v as typeof sportType)}>
                <SelectTrigger id="sportType">
                  <SelectValue placeholder="Select a sport" />
                </SelectTrigger>
                <SelectContent>
                  {sportTypeOptions.map((sport) => (
                    <SelectItem key={sport} value={sport}>
                      {titleCase(sport)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.sportType && <p className="text-sm text-destructive">{errors.sportType.message}</p>}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="eventTitle">Event / Tournament Title *</Label>
              <Input id="eventTitle" placeholder="e.g. City Futsal Championship Final" {...register("eventTitle")} />
              {errors.eventTitle && <p className="text-sm text-destructive">{errors.eventTitle.message}</p>}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="venue">Venue *</Label>
              <Input id="venue" placeholder="e.g. Dasharath Stadium, Kathmandu" {...register("venue")} />
              {errors.venue && <p className="text-sm text-destructive">{errors.venue.message}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="requestedDate">Date & Time *</Label>
                <Input id="requestedDate" type="datetime-local" {...register("requestedDate")} />
                {errors.requestedDate && <p className="text-sm text-destructive">{errors.requestedDate.message}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="durationHours">Duration (hours)</Label>
                <Input id="durationHours" type="number" min={1} max={48} {...register("durationHours")} />
                {errors.durationHours && <p className="text-sm text-destructive">{errors.durationHours.message}</p>}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="packageType">Package Type</Label>
              <Input id="packageType" placeholder="e.g. Basic, Standard, Premium" {...register("packageType")} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="specialRequirements">Special Requirements</Label>
              <Textarea
                id="specialRequirements"
                placeholder="Drone coverage, multi-language commentary, specific camera angles, etc."
                {...register("specialRequirements")}
              />
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={createBooking.isPending}>
              {createBooking.isPending ? "Submitting..." : "Submit Booking Request"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
