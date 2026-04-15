import { z } from 'zod';

export const GenderSchema = z.enum(['male', 'female', 'other']);

export const HobbySchema = z.enum(['sports', 'reading', 'music']);

export const FormSubmissionSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  gender: GenderSchema,
  mobile: z.string().regex(/^\d{10}$/, 'Mobile must be exactly 10 digits'),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'DOB must be YYYY-MM-DD'),
  subjects: z.array(z.string()).default([]),
  hobbies: z.array(HobbySchema).default([]),
  filename: z.string().optional(),
  address: z.string().default(''),
  state: z.string().min(1),
  city: z.string().min(1),
});

export type FormSubmission = z.infer<typeof FormSubmissionSchema>;
