import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { dataProvider } from '@/lib/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default async function EmployeesPage() {
    const employees = await dataProvider.getEmployees();
    const avatarMap = new Map(PlaceHolderImages.map(img => [img.id, img.imageUrl]));
    
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Employees</CardTitle>
                    <CardDescription>Manage your team members and their profiles.</CardDescription>
                </div>
                 <Button asChild>
                    <Link href="/admin/employees/new">Add Employee</Link>
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead className="hidden sm:table-cell">Role</TableHead>
                            <TableHead className="hidden md:table-cell">Total Leave Days</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {employees.map(employee => {
                            const initials = employee.name.split(' ').map(n => n[0]).join('');
                            const avatarUrl = avatarMap.get(`user-avatar-${employee.id}`) || employee.avatarUrl;
                            return (
                                <TableRow key={employee.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={avatarUrl} alt={employee.name} data-ai-hint="person portrait" />
                                                <AvatarFallback>{initials}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">{employee.name}</div>
                                                <div className="text-sm text-muted-foreground">{employee.email}</div>
                                                <div className="text-sm text-muted-foreground">{employee.phoneNumber}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        <Badge variant={employee.role === 'admin' ? 'default' : 'secondary'} className="capitalize">{employee.role}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{employee.totalLeaveDays} days</TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
