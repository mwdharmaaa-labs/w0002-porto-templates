import { z } from "zod";

export const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be at most 80 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  topic: z.enum(["Project Inquiry", "Full-Time Role", "Technical Advisory", "General"]),
  message: z
    .string()
    .trim()
    .min(12, "Message must be at least 12 characters.")
    .max(2000, "Message must be at most 2000 characters."),
});

export type ContactPayload = z.infer<typeof contactPayloadSchema>;
