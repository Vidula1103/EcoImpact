'use client';

import VolunteerSignupsChart from '@/components/admin/volunteer-signups-chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Volunteer Analytics</h1>
        <p className="text-muted-foreground">
          Insights into volunteer engagement and activity trends.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Volunteer Signups (Last 3 Months)</CardTitle>
          <CardDescription>
            Number of new volunteers who registered in the past three months.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VolunteerSignupsChart />
        </CardContent>
      </Card>
    </div>
  );
}
