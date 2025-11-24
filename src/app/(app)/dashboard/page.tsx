'use server';
import DashboardClientPage from "./dashboard-client-page";
import { dataProvider } from "@/lib/data";
import { verifySession } from "@/lib/session";

export default async function DashboardPage() {
    const user = await verifySession();

    if (!user?.employeeDetails) {
        return <div>Employee not found. Please contact support.</div>;
    }

    const leaveRequests = await dataProvider.getLeaveRequestsByEmployee(user.employeeDetails.id);

    return <DashboardClientPage employee={user.employeeDetails} initialLeaveRequests={leaveRequests} />
}
