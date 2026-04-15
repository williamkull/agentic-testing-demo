import { z } from 'zod';

export const TableRowSchema = z.object({
  id: z.number().int().positive(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().min(0).max(150),
  salary: z.number().min(0),
  department: z.string().min(1),
});

export type TableRow = z.infer<typeof TableRowSchema>;
