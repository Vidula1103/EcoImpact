"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Footprint {
    id: string;
    activityType: string;
    calculatedCo2Reduction: number;
    activityDate?: string;
}

export default function SummaryPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const footprintsQuery = useMemoFirebase(() => {
        if (!user) return null;
        return collection(firestore, `users/${user.uid}/footprints`);
    }, [user, firestore]);

    const { data: footprintsData, isLoading: areFootprintsLoading } = useCollection<Footprint>(footprintsQuery);

    const { chartData, totalSaved } = useMemo(() => {
        if (!footprintsData) {
            return { chartData: [], totalSaved: 0 };
        }

        const activityTotals = footprintsData.reduce((acc, curr) => {
            if (!acc[curr.activityType]) {
                acc[curr.activityType] = 0;
            }
            acc[curr.activityType] += curr.calculatedCo2Reduction;
            return acc;
        }, {} as Record<string, number>);

        const dataForChart = Object.entries(activityTotals).map(([activity, saved]) => ({
            activity,
            saved,
        }));
        
        const total = dataForChart.reduce((acc, item) => acc + item.saved, 0);

        return { chartData: dataForChart, totalSaved: total };
    }, [footprintsData]);

    const isLoading = isUserLoading || areFootprintsLoading;

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-center p-6 bg-secondary rounded-lg">
                        <Skeleton className="h-6 w-32 mx-auto mb-2" />
                        <Skeleton className="h-12 w-48 mx-auto" />
                    </div>
                    <Skeleton className="w-full h-80" />
                    <div className="mt-8">
                        <Skeleton className="h-8 w-1/4 mb-4" />
                        <Skeleton className="w-full h-40" />
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>My Carbon Footprint Summary</CardTitle>
                <CardDescription>A detailed breakdown of your positive environmental impact.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="text-center p-6 bg-secondary rounded-lg">
                    <p className="text-muted-foreground">Your Total CO₂ Savings</p>
                    <p className="text-5xl font-bold text-primary">{totalSaved.toFixed(2)} kg</p>
                </div>
                 <div className="w-full h-80">
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <XAxis dataKey="activity" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} contentStyle={{ backgroundColor: 'hsl(var(--background))' }} />
                                <Legend />
                                <Bar dataKey="saved" name="CO₂ Saved (kg)" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                            <p>No carbon savings recorded yet. Use the calculator to add your impact!</p>
                        </div>
                    )}
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-4">Calculation History</h3>
                    <div className="border rounded-lg">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Activity</TableHead>
                                    <TableHead className="text-right">CO₂ Saved (kg)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {footprintsData && footprintsData.length > 0 ? (
                                    footprintsData.sort((a, b) => new Date(b.activityDate!).getTime() - new Date(a.activityDate!).getTime()).map(footprint => (
                                        <TableRow key={footprint.id}>
                                            <TableCell>
                                                {footprint.activityDate ? new Date(footprint.activityDate).toLocaleDateString() : 'N/A'}
                                            </TableCell>
                                            <TableCell>{footprint.activityType}</TableCell>
                                            <TableCell className="text-right">{footprint.calculatedCo2Reduction.toFixed(2)}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center text-muted-foreground">
                                            No history to display.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>

            </CardContent>
        </Card>
    );
}
