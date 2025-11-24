
import { z } from 'zod';

export const addEmployeeSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  phoneNumber: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  role: z.enum(['employee', 'admin']),
  totalLeaveDays: z.coerce.number().min(0, { message: 'Total leave days must be a positive number.' }),
});
