
'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { getDaysBetween, getLeaveTypeName } from '@/lib/utils';
import { updateLeaveStatusAction } from '@/lib/actions';
import { format } from 'date-fns';
import { useTransition } from 'react';
import { Check, X } from 'lucide-react';
import type { LeaveRequest } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type RequestWithEmployee = LeaveRequest & { employeeName: string };

export default function AdminLeaveTable({ requests }: { requests: RequestWithEmployee[] }) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAction = (id: string, status: 'approved' | 'rejected') => {
    startTransition(async () => {
        await updateLeaveStatusAction(id, status);
        toast({
            title: `Request ${status}`,
            description: `The leave request has been ${status}.`
        })
    });
  };

  return (
    <TooltipProvider>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[150px]">Employee</TableHead>
            <TableHead>Dates</TableHead>
            <TableHead className="hidden md:table-cell">Type</TableHead>
            <TableHead className="hidden lg:table-cell">Reason</TableHead>
            <TableHead className="text-right w-[180px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.length === 0 && (
              <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">No pending requests.</TableCell>
              </TableRow>
          )}
          {requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="font-medium">{request.employeeName}</TableCell>
              <TableCell>
                <div>{format(new Date(request.startDate), 'LLL dd, y')} - {format(new Date(request.endDate), 'LLL dd, y')}</div>
                <div className="text-sm text-muted-foreground">{getDaysBetween(new Date(request.startDate), new Date(request.endDate))} days</div>
              </TableCell>
              <TableCell className="capitalize hidden md:table-cell">{getLeaveTypeName(request.leaveType)}</TableCell>
              <TableCell className="max-w-[200px] truncate hidden lg:table-cell">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <span className="cursor-default">{request.reason}</span>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p className="max-w-xs">{request.reason}</p>
                    </TooltipContent>
                </Tooltip>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="sm"
                    className="bg-accent text-accent-foreground hover:bg-accent/80"
                    onClick={() => handleAction(request.id, 'approved')}
                    disabled={isPending}
                  >
                    <Check className="mr-2 h-4 w-4" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleAction(request.id, 'rejected')}
                    disabled={isPending}
                  >
                    <X className="mr-2 h-4 w-4" /> Reject
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TooltipProvider>
  );
}
