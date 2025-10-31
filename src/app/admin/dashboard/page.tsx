

"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Leaf, Users, ShieldCheck, ListTodo } from "lucide-react"
import { useFirestore, useCollection, useMemoFirebase, useUser, useDoc } from "@/firebase";
import { collection, doc, collectionGroup, query, where } from "firebase/firestore";
import type { Volunteer } from "@/lib/data";
import { activities } from "@/lib/data";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { mockVolunteers } from "@/lib/mock-volunteers";
import { allVolunteerSignups } from "@/lib/mock-volunteer-signups";

interface UserProfile {
    id: string;
    carbonFootprintSaved?: number;
}

interface Footprint {
    id: string;
    activityType: string;
    calculatedCo2Reduction: number;
}

export default function AdminDashboardPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const adminRoleDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [user, firestore]);
  
  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleDocRef);
  const isAdmin = useMemo(() => !!adminRole, [adminRole]);

  const volunteersQuery = useMemoFirebase(() => collection(firestore, 'volunteers'), [firestore]);
  
  const footprintsQuery = useMemoFirebase(() => {
    // This query requires admin privileges, so only run it if the user is an admin.
    if (!isAdmin) return null;
    return collectionGroup(firestore, 'footprints');
  }, [firestore, isAdmin]);


  const { data: liveVolunteers, isLoading: volunteersLoading } = useCollection<Volunteer>(volunteersQuery);
  const { data: footprints, isLoading: footprintsLoading } = useCollection<Footprint>(footprintsQuery as any);
  
  const upcomingActivitiesCount = useMemo(() => {
    return activities.filter(a => a.type === 'upcoming').length;
  }, []);

  const { totalVolunteers, volunteerSignupsData } = useMemo(() => {
    const allVolunteers = [...(liveVolunteers || []), ...mockVolunteers];
    if (allVolunteers.length === 0) return { totalVolunteers: 0, volunteerSignupsData: [] };
    
    const monthlySignups: { [key: string]: { count: number, year: number, monthNum: number } } = {};

    allVolunteers.forEach(v => {
      const date = v.joinedDate ? (typeof v.joinedDate === 'string' ? new Date(v.joinedDate) : new Date((v.joinedDate as any).seconds * 1000)) : new Date();
      const year = date.getFullYear();
      const monthNum = date.getMonth();
      const month = date.toLocaleString('default', { month: 'short' });
      const key = `${year}-${month}`;

      if (!monthlySignups[key]) {
        monthlySignups[key] = { count: 0, year, monthNum };
      }
      monthlySignups[key].count++;
    });

    const chartData = Object.entries(monthlySignups).map(([key, value]) => ({
      month: key.split('-')[1],
      signups: value.count,
      year: value.year,
      monthNum: value.monthNum,
    }));
    
    chartData.sort((a,b) => (a.year * 100 + a.monthNum) - (b.year * 100 + b.monthNum));

    return { totalVolunteers: allVolunteers.length, volunteerSignupsData: chartData };
  }, [liveVolunteers]);

  // Combine live footprints (if admin) with mock CO2 data
  const combinedFootprints = useMemo(() => {
    const mockFootprints: Footprint[] = allVolunteerSignups.map((signup, index) => ({
      id: `mock-fp-${index}`,
      activityType: signup.areasOfInterest,
      calculatedCo2Reduction: signup.co2Consumption,
    }));

    if (!footprints) {
      return mockFootprints;
    }

    const liveFootprintIds = new Set(footprints.map(fp => fp.id));
    const uniqueMockFootprints = mockFootprints.filter(mfp => !liveFootprintIds.has(mfp.id));

    return [...footprints, ...uniqueMockFootprints];
  }, [footprints]);


  const totalCo2Saved = useMemo(() => {
    return combinedFootprints.reduce((acc, fp) => acc + (fp.calculatedCo2Reduction || 0), 0);
  }, [combinedFootprints]);
  
  const carbonSavingsByActivityData = useMemo(() => {
    const activityTotals = combinedFootprints.reduce((acc, curr) => {
        const activityType = curr.activityType || 'Uncategorized';
        if (!acc[activityType]) {
            acc[activityType] = 0;
        }
        acc[activityType] += curr.calculatedCo2Reduction;
        return acc;
    }, {} as Record<string, number>);

    return Object.entries(activityTotals).map(([activity, saved]) => ({
        activity,
        saved: parseFloat(saved.toFixed(2)),
    }));
  }, [combinedFootprints]);


  const isLoading = isUserLoading || isAdminRoleLoading || volunteersLoading || footprintsLoading;
  
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volunteers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-8 w-16" /> : <div className="text-2xl font-bold">{totalVolunteers}</div>}
            <p className="text-xs text-muted-foreground">Total registered volunteers</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Activities</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingActivitiesCount}</div>
            <p className="text-xs text-muted-foreground">Ready for volunteers</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total CO₂ Saved (kg)</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {(isLoading && isAdmin) ? <Skeleton className="h-8 w-24" /> : (
              <div className="text-2xl font-bold">{totalCo2Saved.toFixed(2)} kg</div>
            )}
            <p className="text-xs text-muted-foreground">Total impact by all users</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Volunteer Signups</CardTitle>
            <CardDescription>Monthly volunteer signups.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              {volunteersLoading ? <Skeleton className="h-full w-full" /> : (
                <BarChart data={volunteerSignupsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="signups" name="Signups" fill="hsl(var(--primary))" />
                </BarChart>
              )}
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Carbon Savings by Activity</CardTitle>
            <CardDescription>Total CO₂ saved per activity type across all users.</CardDescription>
          </CardHeader>
          <CardContent>
            {(isLoading && isAdmin) ? <Skeleton className="h-[300px] w-full" /> : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={carbonSavingsByActivityData} margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="activity" angle={-45} textAnchor="end" height={80} interval={0} />
                    <YAxis />
                    <Tooltip />
                    <Legend verticalAlign="top" />
                    <Bar dataKey="saved" name="CO₂ Saved (kg)" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
