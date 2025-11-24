
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getDaysBetween, getLeaveTypeName } from '@/lib/utils';
import { CalendarClock, Briefcase, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import type { Employee, LeaveRequest } from '@/lib/types';

export default function DashboardClientPage({ employee, initialLeaveRequests }: { employee: Employee, initialLeaveRequests: LeaveRequest[] }) {
  
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);

  useEffect(() => {
    const requestsWithDates = initialLeaveRequests.map(req => ({
      ...req,
      startDate: new Date(req.startDate),
      endDate: new Date(req.endDate),
      createdAt: new Date(req.createdAt),
    }));
    setLeaveRequests(requestsWithDates);
  }, [initialLeaveRequests]);

  const approvedLeaveDays = leaveRequests
    .filter((req) => req.status === 'approved')
    .reduce((acc, req) => acc + getDaysBetween(req.startDate, req.endDate), 0);

  const leaveBalance = employee.totalLeaveDays - approvedLeaveDays;

  const recentRequests = [...leaveRequests]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 3);

  const upcomingLeave = [...leaveRequests]
    .sort((a,b) => a.startDate.getTime() - b.startDate.getTime())
    .find(req => req.status === 'approved' && req.startDate > new Date());

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'approved':
        return 'default';
      case 'rejected':
        return 'destructive';
      case 'pending':
      default:
        return 'secondary';
    }
  };

  return (
    <div className="grid gap-4 md:gap-8">
       <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold font-headline">Welcome, {employee.name.split(' ')[0]}!</h1>
            <Button asChild>
                <Link href="/leave/request"><PlusCircle className="mr-2 h-4 w-4" />New Request</Link>
            </Button>
        </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leave Balance</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leaveBalance} days</div>
            <p className="text-xs text-muted-foreground">
              out of {employee.totalLeaveDays} days total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved Leave</CardTitle>
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{approvedLeaveDays} days</div>
            <p className="text-xs text-muted-foreground">
              taken this year
            </p>
          </CardContent>
        </Card>
         <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle>Upcoming Leave</CardTitle>
             <CardDescription>
                Your next approved time off.
            </CardDescription>
          </Header>
          <CardContent>
           {upcomingLeave ? (
                <div className="space-y-1">
                    <p className="text-sm font-medium">{format(upcomingLeave.startDate, "MMMM do, yyyy")}</p>
                    <p className="text-xs text-muted-foreground capitalize">{getLeaveTypeName(upcomingLeave.leaveType)}</p>
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">No upcoming leave scheduled.</p>
            )}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Leave Requests</CardTitle>
          <CardDescription>Your last 3 leave requests.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Dates</TableHead>
                        <TableHead className="hidden sm:table-cell">Type</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentRequests.map(request => (
                         <TableRow key={request.id}>
                            <TableCell>
                                <div className="font-medium">{format(request.startDate, 'LLL dd, y')} - {format(request.endDate, 'LLL dd, y')}</div>
                                <div className="text-sm text-muted-foreground hidden sm:inline">{getDaysBetween(request.startDate, request.endDate)} days</div>
                            </TableCell>
                            <TableCell className="capitalize hidden sm:table-cell">{getLeaveTypeName(request.leaveType)}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant={getBadgeVariant(request.status)} className="capitalize">{request.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
