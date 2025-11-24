
'use server';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import LeaveRequestForm from './leave-request-form';
import { verifySession } from '@/lib/session';
import { redirect } from 'next/navigation';

export default async function NewLeaveRequestPage() {
    const user = await verifySession();
    if (!user) {
        redirect('/login');
    }

    return (
        <div className="mx-auto max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle>New Leave Request</CardTitle>
                    <CardDescription>
                        Fill out the form below to request time off. Your request will be sent to an administrator for approval.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <LeaveRequestForm user={user} />
                </CardContent>
            </Card>
        </div>
    )
}
