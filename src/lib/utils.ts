
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { LeaveRequest } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getDaysBetween = (start: Date, end: Date): number => {
    const oneDay = 24 * 60 * 60 * 1000;
    const startUTC = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
    const endUTC = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
    return Math.floor((endUTC - startUTC) / oneDay) + 1;
};

// A helper to convert MySQL RowDataPacket to our plain objects
export function plain<T>(data: T): T {
    return JSON.parse(JSON.stringify(data));
}

export const getLeaveTypeName = (leaveType: LeaveRequest['leaveType']): string => {
    switch (leaveType) {
        case 'annual':
            return 'Annual Leave (paid)';
        case 'sick':
            return 'Sick Leave';
        case 'comp-off':
            return 'Comp Off Leave';
        default:
            return 'Leave';
    }
}
