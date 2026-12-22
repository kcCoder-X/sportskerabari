import { z } from "zod";

export const sportTypeOptions = [
  "FOOTBALL",
  "VOLLEYBALL",
  "CRICKET",
  "BASKETBALL",
  "FUTSAL",
  "OTHER",
] as const;

export const createBookingSchema = z.object({
  sportType: z.enum(sportTypeOptions, { required_error: "Please select a sport" }),
  eventTitle: z.string().min(1, "Event title is required").max(255),
  venue: z.string().min(1, "Venue is required").max(255),
  requestedDate: z
    .string()
    .min(1, "Please choose a date and time")
    .refine((val) => new Date(val).getTime() > Date.now(), {
      message: "Requested date must be in the future",
    }),
  durationHours: z.coerce.number().int().min(1).max(48).optional(),
  packageType: z.string().max(100).optional().or(z.literal("")),
  specialRequirements: z.string().max(2000).optional().or(z.literal("")),
});
export type CreateBookingFormValues = z.infer<typeof createBookingSchema>;
