
import type { JWTPayload } from 'jose';

export type Employee = {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  role: 'employee' | 'admin';
  avatarUrl: string;
  totalLeaveDays: number;
};

export type LeaveRequest = {
  id:string;
  employeeId: string;
  startDate: Date;
  endDate: Date;
  leaveType: 'annual' | 'sick' | 'comp-off';
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
};

export type User = JWTPayload & {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  employeeDetails?: Employee;
};
