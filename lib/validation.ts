import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell me your name.")
    .max(80, "That name is a little long."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(160, "That email address is a little long.")
    .pipe(z.email("Please use a valid email address.")),
  subject: z
    .string()
    .trim()
    .min(3, "Add a short subject so I know what this is about.")
    .max(140, "Please keep the subject under 140 characters."),
  message: z
    .string()
    .trim()
    .min(20, "A little more detail helps — at least 20 characters.")
    .max(4000, "Please keep the message under 4000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldName = keyof ContactInput;

export function collectFieldErrors(
  error: z.ZodError,
): Partial<Record<ContactFieldName, string>> {
  const errors: Partial<Record<ContactFieldName, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !(field in errors)) {
      errors[field as ContactFieldName] = issue.message;
    }
  }
  return errors;
}
