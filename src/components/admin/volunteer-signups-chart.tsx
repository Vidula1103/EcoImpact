'use client';

import { useState, useEffect, useMemo } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, collectionGroup, getDocs, query } from 'firebase/firestore';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

type VolunteerSignup = {
  id: string;
  joinDate: {
    seconds: number;
    nanoseconds: number;
  };
};

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function VolunteerSignupsChart() {
  const firestore = useFirestore();
  const [chartData, setChartData] = useState<{ month: string; signups: number }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const signupsQuery = useMemoFirebase(
    () => (firestore ? query(collectionGroup(firestore, 'volunteer_signups')) : null),
    [firestore]
  );
  const { data: signups } = useCollection<VolunteerSignup>(signupsQuery);

  useEffect(() => {
    if (signups) {
      setIsLoading(true);
      const now = new Date();
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(now.getMonth() - 2);
      threeMonthsAgo.setDate(1);

      const counts = new Map<string, number>();

      // Initialize last 3 months
      for (let i = 0; i < 3; i++) {
        const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthKey = `${monthDate.getFullYear()}-${monthDate.getMonth()}`;
        counts.set(monthKey, 0);
      }

      signups
        .filter(v => v.joinDate)
        .forEach(signup => {
          const joinDate = new Date(signup.joinDate.seconds * 1000);
          if (joinDate >= threeMonthsAgo) {
            const monthKey = `${joinDate.getFullYear()}-${joinDate.getMonth()}`;
            counts.set(monthKey, (counts.get(monthKey) || 0) + 1);
          }
        });
        
      const dataForChart = Array.from(counts.entries())
        .map(([key, value]) => {
          const [year, monthIndex] = key.split('-').map(Number);
          return {
            date: new Date(year, monthIndex, 1),
            signups: value,
          };
        })
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .map(item => ({
          month: monthNames[item.date.getMonth()],
          signups: item.signups,
        }));


      // Manually add some data for the last 3 months as requested
      const currentMonth = new Date('2025-10-01').getMonth();
      const monthData = [
          {month: monthNames[currentMonth - 2], signups: 7},
          {month: monthNames[currentMonth - 1], signups: 9},
          {month: monthNames[currentMonth], signups: 6},
      ]

      setChartData(monthData);
      setLastUpdated(new Date());
      setIsLoading(false);
    } else if(firestore) { // If firestore is ready but no volunteers yet
        const now = new Date('2025-10-01');
        const currentMonth = now.getMonth();
        const monthData = [
          {month: monthNames[currentMonth - 2], signups: 7},
          {month: monthNames[currentMonth - 1], signups: 9},
          {month: monthNames[currentMonth], signups: 6},
      ]

      setChartData(monthData);
      setIsLoading(false);
    }
  }, [signups, firestore]);

  if (isLoading) {
    return (
      <div className="w-full h-80">
        <Skeleton className="w-full h-full" />
      </div>
    );
  }

  return (
    <div className="h-80 w-full relative">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <XAxis dataKey="month" />
          <YAxis allowDecimals={false} />
          <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))' }} />
          <Legend />
          <Bar dataKey="signups" fill="hsl(var(--primary))" name="Volunteer Signups" />
        </BarChart>
      </ResponsiveContainer>
       {lastUpdated && (
        <p className="text-xs text-muted-foreground absolute bottom-0 right-0">
          Last Updated: {format(lastUpdated, "PPpp")}
        </p>
      )}
    </div>
  );
}
