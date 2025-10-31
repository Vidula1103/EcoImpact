'use client';

import * as React from 'react';
import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '../ui/skeleton';
import { co2Averages, type allVolunteerSignups } from '@/lib/mock-volunteer-signups';
import { Users, Droplets, TrendingUp } from 'lucide-react';

type VolunteerSignup = (typeof allVolunteerSignups)[0];
type LiveVolunteerSignup = {
  fullName: string;
  email: string;
  phoneNumber: string;
  city: string;
  areasOfInterest: string;
  joinDate: string;
  status: 'Active' | 'Pending';
  co2Consumption: number;
}

interface VolunteerAnalyticsProps {
  allSignups: VolunteerSignup[];
  liveSignups: LiveVolunteerSignup[];
  isLoading: boolean;
}

const activityTypes = Object.keys(co2Averages);
const months = ['All', 'July', 'August', 'September', 'October'];

export default function VolunteerAnalytics({ allSignups, liveSignups, isLoading }: VolunteerAnalyticsProps) {
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [selectedActivity, setSelectedActivity] = useState('All');

  const combinedSignups = useMemo(() => {
    const liveEmails = new Set(liveSignups.map(s => s.email));
    const mockSignupsToAdd = allSignups.filter(s => !liveEmails.has(s.email));
    return [...liveSignups, ...mockSignupsToAdd];
  }, [allSignups, liveSignups]);


  const filteredData = useMemo(() => {
    let data = combinedSignups;

    if (selectedMonth !== 'All') {
      const monthIndex = new Date(Date.parse(selectedMonth +" 1, 2025")).getMonth();
      data = data.filter(signup => new Date(signup.joinDate).getMonth() === monthIndex);
    }

    if (selectedActivity !== 'All') {
      data = data.filter(signup => signup.areasOfInterest === selectedActivity);
    }

    return data;
  }, [combinedSignups, selectedMonth, selectedActivity]);

  const { chartData, totalVolunteers, avgCo2, highestImpactActivity } = useMemo(() => {
    if (filteredData.length === 0) {
      return { chartData: [], totalVolunteers: 0, avgCo2: 0, highestImpactActivity: 'N/A' };
    }

    const co2ByActivity = activityTypes.reduce((acc, activity) => {
      acc[activity] = 0;
      return acc;
    }, {} as Record<string, number>);

    for (const signup of filteredData) {
        if (co2ByActivity.hasOwnProperty(signup.areasOfInterest)) {
            co2ByActivity[signup.areasOfInterest] += signup.co2Consumption;
        }
    }
    
    const chartData = Object.entries(co2ByActivity).map(([name, total]) => ({
      name,
      'Total CO2': parseFloat(total.toFixed(2)),
    }));

    const totalCo2 = filteredData.reduce((sum, s) => sum + s.co2Consumption, 0);
    const totalVolunteers = filteredData.length;
    const avgCo2 = totalVolunteers > 0 ? totalCo2 / totalVolunteers : 0;
    
    const highestImpact = chartData.reduce((max, current) => (current['Total CO2'] > max['Total CO2'] ? current : max), chartData[0]);

    return {
      chartData,
      totalVolunteers,
      avgCo2,
      highestImpactActivity: highestImpact.name,
    };
  }, [filteredData]);

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>CO₂ Consumption Analysis by Volunteer Activities</CardTitle>
        <CardDescription>July–October 2025</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by Month" />
            </SelectTrigger>
            <SelectContent>
              {months.map(month => (
                <SelectItem key={month} value={month}>{month}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedActivity} onValueChange={setSelectedActivity}>
            <SelectTrigger className="w-full sm:w-[240px]">
              <SelectValue placeholder="Filter by Activity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Activities</SelectItem>
              {activityTypes.map(activity => (
                <SelectItem key={activity} value={activity}>{activity}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
             <Card className="bg-background/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Volunteers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalVolunteers}</div>
                    <p className="text-xs text-muted-foreground">{selectedMonth} signups</p>
                </CardContent>
            </Card>
            <Card className="bg-background/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg. CO₂ per Volunteer</CardTitle>
                    <Droplets className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{avgCo2.toFixed(2)} kg</div>
                     <p className="text-xs text-muted-foreground">Average contribution</p>
                </CardContent>
            </Card>
            <Card className="bg-background/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Highest-Impact Activity</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">{highestImpactActivity}</div>
                     <p className="text-xs text-muted-foreground">Based on current filters</p>
                </CardContent>
            </Card>
        </div>

        <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Total CO2" fill="hsl(var(--primary))" name="Total CO₂ (kg)" />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

    