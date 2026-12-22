import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().max(50).optional().or(z.literal("")),
  subject: z.string().max(255).optional().or(z.literal("")),
  message: z.string().min(1, "Message is required").max(5000),
});
export type ContactFormValues = z.infer<typeof contactSchema>;
