

"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Leaf, Users, ShieldCheck, ListTodo } from "lucide-react"
import { useFirestore, useCollection, useMemoFirebase, useUser, useDoc } from "@/firebase";
import { collection, doc, collectionGroup } from "firebase/firestore";
import type { Volunteer } from "@/lib/data";
import { activities } from "@/lib/data";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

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
  
  // Conditionally create queries only if the user is an admin
  const usersQuery = useMemoFirebase(() => isAdmin ? collection(firestore, 'users') : null, [firestore, isAdmin]);
  const footprintsQuery = useMemoFirebase(() => isAdmin ? collectionGroup(firestore, 'footprints') : null, [firestore, isAdmin]);


  const { data: volunteers, isLoading: volunteersLoading } = useCollection<Volunteer>(volunteersQuery);
  const { data: users, isLoading: usersLoading } = useCollection<UserProfile>(usersQuery);
  const { data: footprints, isLoading: footprintsLoading } = useCollection<Footprint>(footprintsQuery as any);
  
  const upcomingActivitiesCount = useMemo(() => {
    return activities.filter(a => a.type === 'upcoming').length;
  }, []);

  const { totalVolunteers, volunteerSignupsData } = useMemo(() => {
    if (!volunteers) return { totalVolunteers: 0, volunteerSignupsData: [] };
    
    const monthlySignups: { [key: string]: number } = {};

    volunteers.forEach(v => {
      // Handle both string and timestamp formats for joinedDate
      const date = typeof (v as any).joinedDate === 'string' ? new Date((v as any).joinedDate) : new Date((v as any).joinedDate.seconds * 1000);
      const month = date.toLocaleString('default', { month: 'short' });
      monthlySignups[month] = (monthlySignups[month] || 0) + 1;
    });

    const chartData = Object.keys(monthlySignups).map(month => ({
      month,
      signups: monthlySignups[month],
    }));

    return { totalVolunteers: volunteers.length, volunteerSignupsData: chartData };
  }, [volunteers]);

  const totalCo2Saved = useMemo(() => {
    if (!footprints) return 0;
    return footprints.reduce((acc, fp) => acc + (fp.calculatedCo2Reduction || 0), 0);
  }, [footprints]);
  
  const carbonSavingsByActivityData = useMemo(() => {
    if (!footprints) return [];

    const activityTotals = footprints.reduce((acc, curr) => {
        if (!acc[curr.activityType]) {
            acc[curr.activityType] = 0;
        }
        acc[curr.activityType] += curr.calculatedCo2Reduction;
        return acc;
    }, {} as Record<string, number>);

    return Object.entries(activityTotals).map(([activity, saved]) => ({
        activity,
        saved,
    }));
  }, [footprints]);


  const isLoading = isUserLoading || isAdminRoleLoading || volunteersLoading || (isAdmin && (usersLoading || footprintsLoading));
  
  const renderNoPermissions = () => (
    <div className="text-center text-muted-foreground p-8 bg-secondary rounded-lg">
      <ShieldCheck className="mx-auto h-12 w-12 text-primary mb-4" />
      <h3 className="text-xl font-semibold">Admin Permissions Required</h3>
      <p>You do not have permission to view these analytics. Please contact the system administrator.</p>
    </div>
  );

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
            {isLoading ? <Skeleton className="h-8 w-24" /> : (
              isAdmin ? <div className="text-2xl font-bold">{totalCo2Saved.toFixed(2)} kg</div> : <div className="text-sm text-muted-foreground">Admin Only</div>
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
              {isLoading ? <Skeleton className="h-full w-full" /> : (
                <LineChart data={volunteerSignupsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="signups" name="Signups" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} />
                </LineChart>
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
            {isLoading ? <Skeleton className="h-[300px] w-full" /> : (
              !isAdmin ? renderNoPermissions() : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={carbonSavingsByActivityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="activity" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="saved" name="CO₂ Saved (kg)" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              )
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
