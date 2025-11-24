import type { Employee, LeaveRequest } from '../types';
import type { z } from 'zod';
import type { addEmployeeSchema } from '../schemas';
import { db } from '../db';
import type { RowDataPacket } from 'mysql2';
import { plain } from '../utils';

// --- API Functions ---

export async function getEmployees(): Promise<Employee[]> {
  const [rows] = await db.query<RowDataPacket[]>('SELECT id, name, email, phoneNumber, role, avatarUrl, totalLeaveDays FROM employees ORDER BY name');
  return plain(rows) as Employee[];
}

export async function getEmployeeById(id: string): Promise<Employee | undefined> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT id, name, email, phoneNumber, role, avatarUrl, totalLeaveDays FROM employees WHERE id = ?', [id]);
    return rows.length > 0 ? plain(rows[0]) as Employee : undefined;
}

export async function getEmployeeByEmail(email: string): Promise<Employee | undefined> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT id, name, email, phoneNumber, role, avatarUrl, totalLeaveDays FROM employees WHERE email = ?', [email]);
    return rows.length > 0 ? plain(rows[0]) as Employee : undefined;
}

export async function addEmployee(employeeData: z.infer<typeof addEmployeeSchema>): Promise<any> {
    const { name, email, phoneNumber, role, totalLeaveDays } = employeeData;
    const avatarUrl = `https://picsum.photos/seed/${Math.random()}/100/100`;
    
    const [result] = await db.query('INSERT INTO employees (name, email, phoneNumber, role, totalLeaveDays, avatarUrl) VALUES (?, ?, ?, ?, ?, ?)', [name, email, phoneNumber, role, totalLeaveDays, avatarUrl]);
    
    return result;
}

export async function getLeaveRequests(): Promise<LeaveRequest[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT id, employeeId, startDate, endDate, leaveType, reason, status, createdAt FROM leave_requests');
    return plain(rows) as LeaveRequest[];
}

export async function getLeaveRequestsByEmployee(employeeId: string): Promise<LeaveRequest[]> {
  const [rows] = await db.query<RowDataPacket[]>('SELECT id, employeeId, startDate, endDate, leaveType, reason, status, createdAt FROM leave_requests WHERE employeeId = ?', [employeeId]);
  return plain(rows) as LeaveRequest[];
}

export async function addLeaveRequest(requestData: Omit<LeaveRequest, 'id' | 'createdAt' | 'status'>): Promise<any> {
  const { employeeId, startDate, endDate, leaveType, reason } = requestData;
  const [result] = await db.query('INSERT INTO leave_requests (employeeId, startDate, endDate, leaveType, reason, status, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)', [employeeId, startDate, endDate, leaveType, reason, 'pending', new Date()]);

  return result;
}

export async function updateLeaveRequestStatus(id: string, status: 'approved' | 'rejected'): Promise<any> {
    const [result] = await db.query('UPDATE leave_requests SET status = ? WHERE id = ?', [status, id]);
    return result;
}
