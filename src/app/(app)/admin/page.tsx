import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { dataProvider } from '@/lib/data';
import AdminLeaveTable from './components/admin-leave-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function AdminPage() {
  const allLeaveRequests = await dataProvider.getLeaveRequests();
  const employees = await dataProvider.getEmployees();
  const employeeMap = new Map(employees.map(e => [e.id, e.name]));

  const requestsWithEmployee = allLeaveRequests.map(req => ({
      ...req,
      employeeName: employeeMap.get(req.employeeId) || 'Unknown',
    })).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const pendingRequests = requestsWithEmployee.filter((req) => req.status === 'pending');
  const processedRequests = requestsWithEmployee.filter((req) => req.status !== 'pending');
  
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
    <Tabs defaultValue="pending">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold font-headline">Admin Review</h1>
        <div className="flex items-center gap-4">
          <Button asChild variant="outline">
            <Link href="/admin/employees">Manage Employees</Link>
          </Button>
          <TabsList>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
        </div>
      </div>
      <TabsContent value="pending">
        <Card>
          <CardHeader>
            <CardTitle>Pending Leave Requests</CardTitle>
            <CardDescription>Review and respond to new leave requests.</CardDescription>
          </CardHeader>
          <CardContent>
            <AdminLeaveTable requests={pendingRequests} />
          </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="history">
        <Card>
          <CardHeader>
            <CardTitle>Request History</CardTitle>
            <CardDescription>A log of all processed leave requests.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Dates</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {processedRequests.map(request => (
                        <TableRow key={request.id}>
                            <TableCell>{request.employeeName}</TableCell>
                            <TableCell>{format(request.startDate, 'LLL dd, y')} - {format(request.endDate, 'LLL dd, y')}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant={getBadgeVariant(request.status)} className="capitalize">{request.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
