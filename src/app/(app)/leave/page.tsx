'use server';
import LeaveHistoryClientPage from "./leave-history-client-page";
import { dataProvider } from "@/lib/data";
import { verifySession } from "@/lib/session";

export default async function LeaveHistoryPage() {
    const user = await verifySession();

    if (!user?.employeeDetails) {
        return <div>Could not load leave history. User not found.</div>
    }

    const leaveRequests = await dataProvider.getLeaveRequestsByEmployee(user.employeeDetails.id);
    const sortedRequests = leaveRequests.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return <LeaveHistoryClientPage requests={sortedRequests} />;
}
