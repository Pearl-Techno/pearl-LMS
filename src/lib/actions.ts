
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { dataProvider } from './data';
import { createSession } from './session';
import { addEmployeeSchema } from './schemas';

const leaveRequestSchema = z.object({
  employeeId: z.string(),
  startDate: z.date(),
  endDate: z.date(),
  leaveType: z.enum(['annual', 'sick', 'comp-off']),
  reason: z.string(),
});

export async function handleLogin(email: string) {
    const employee = await dataProvider.getEmployeeByEmail(email);

    if (!employee) {
        return { success: false, message: 'Could not find an employee with that email.' };
    }

    await createSession(employee);
    revalidatePath('/');
    return { success: true };
}

export async function submitLeaveRequest(data: z.infer<typeof leaveRequestSchema>) {
  try {
    const validatedData = leaveRequestSchema.parse(data);
    await dataProvider.addLeaveRequest(validatedData);
    revalidatePath('/leave');
    revalidatePath('/dashboard');
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    return { success: false, message: 'Failed to submit leave request.' };
  }
}

export async function submitAddEmployee(data: z.infer<typeof addEmployeeSchema>) {
    try {
        const validatedData = addEmployeeSchema.parse(data);
        await dataProvider.addEmployee(validatedData);
        revalidatePath('/admin/employees');
        return { success: true };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { success: false, message: error.errors.map(e => e.message).join(', ') };
        }
        return { success: false, message: 'Failed to add employee.' };
    }
}

export async function updateLeaveStatusAction(id: string, status: 'approved' | 'rejected') {
    await dataProvider.updateLeaveRequestStatus(id, status);
    revalidatePath('/admin');
    revalidatePath('/dashboard');
    revalidatePath('/leave');
}
