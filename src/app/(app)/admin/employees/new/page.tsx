import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AddEmployeeForm from './add-employee-form';

export default function NewEmployeePage() {
    return (
        <div className="mx-auto max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle>Add New Employee</CardTitle>
                    <CardDescription>
                        Fill out the form below to add a new employee to the system.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AddEmployeeForm />
                </CardContent>
            </Card>
        </div>
    )
}
