import z from "zod";

export const applicationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  resumeLink: z.string().url('Resume must be a valid URL'),
  coverNote: z.string().min(1, 'Cover note is required'),
});