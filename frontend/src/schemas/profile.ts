import { z } from "zod";

export const updateProfileSchema = z.object({
  fullName: z.string().max(255).optional().or(z.literal("")),
  phone: z.string().max(50).optional().or(z.literal("")),
  address: z.string().max(500).optional().or(z.literal("")),
  bio: z.string().max(2000).optional().or(z.literal("")),
});
export type UpdateProfileFormValues = z.infer<typeof updateProfileSchema>;

export const availabilityStatusOptions = [
  "AVAILABLE",
  "BUSY",
  "STREAMING_LIVE",
  "TRAVELLING",
  "OFFLINE",
] as const;

export const updateAvailabilitySchema = z.object({
  status: z.enum(availabilityStatusOptions, { required_error: "Please select a status" }),
  currentLocation: z.string().max(255).optional().or(z.literal("")),
  expectedAvailableTime: z.string().optional().or(z.literal("")),
  note: z.string().max(500).optional().or(z.literal("")),
});
export type UpdateAvailabilityFormValues = z.infer<typeof updateAvailabilitySchema>;
