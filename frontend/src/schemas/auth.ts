import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});
export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerCustomerSchema = z.object({
  fullName: z.string().min(1, "Full name is required").max(255),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().max(50).optional().or(z.literal("")),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
export type RegisterCustomerFormValues = z.infer<typeof registerCustomerSchema>;

export const jobTitleOptions = [
  "CAMERA_OPERATOR",
  "COMMENTATOR",
  "DRONE_PILOT",
  "DIRECTOR",
  "TECHNICIAN",
  "EDITOR",
  "PRODUCER",
  "OTHER",
] as const;

export const registerTeamMemberSchema = z.object({
  fullName: z.string().min(1, "Full name is required").max(255),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().min(1, "Phone number is required").max(50),
  requestedJobTitle: z.enum(jobTitleOptions, { required_error: "Please select the role you're applying for" }),
  address: z.string().max(500).optional().or(z.literal("")),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
export type RegisterTeamMemberFormValues = z.infer<typeof registerTeamMemberSchema>;
