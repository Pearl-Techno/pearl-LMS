'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Leave Summary Reports</CardTitle>
          <CardDescription>
            This section is for generating summary reports of employee leave data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>The reporting feature is currently under construction.</p>
        </CardContent>
      </Card>
    </div>
  );
}
