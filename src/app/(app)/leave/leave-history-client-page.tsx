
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
import { PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import type { LeaveRequest } from '@/lib/types';

export default function LeaveHistoryClientPage({ requests }: { requests: LeaveRequest[] }) {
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
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>My Leave History</CardTitle>
            <CardDescription>A record of all your leave requests.</CardDescription>
        </div>
        <Button asChild>
            <Link href="/leave/request"><PlusCircle className="mr-2 h-4 w-4" />New Request</Link>
        </Button>
      </CardHeader>
      <CardContent>
          <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>Dates</TableHead>
                      <TableHead className="hidden md:table-cell">Type</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {requests.length === 0 && (
                      <TableRow>
                          <TableCell colSpan={4} className="text-center h-24">No leave requests found.</TableCell>
                      </TableRow>
                  )}
                  {requests.map(request => (
                       <TableRow key={request.id}>
                          <TableCell>
                              <div className="font-medium">{format(new Date(request.startDate), 'LLL dd, y')} - {format(new Date(request.endDate), 'LLL dd, y')}</div>
                              <div className="text-sm text-muted-foreground">{getDaysBetween(new Date(request.startDate), new Date(request.endDate))} days</div>
                          </TableCell>
                          <TableCell className="capitalize hidden md:table-cell">{getLeaveTypeName(request.leaveType)}</TableCell>
                          <TableCell className="max-w-[200px] md:max-w-[300px] truncate">{request.reason}</TableCell>
                          <TableCell className="text-right">
                              <Badge variant={getBadgeVariant(request.status)} className="capitalize">{request.status}</Badge>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
      </CardContent>
    </Card>
  );
}
