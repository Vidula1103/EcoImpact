"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const userCarbonData = [
    { activity: 'Beach Clean', saved: 150 },
    { activity: 'Tree Planting', saved: 210 },
    { activity: 'Recycling', saved: 90 },
];
const totalSaved = userCarbonData.reduce((acc, item) => acc + item.saved, 0);

export default function SummaryPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Carbon Footprint Summary</CardTitle>
                <CardDescription>A detailed breakdown of your positive environmental impact.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="text-center p-6 bg-secondary rounded-lg">
                    <p className="text-muted-foreground">Your Total CO₂ Savings</p>
                    <p className="text-5xl font-bold text-primary">{totalSaved} kg</p>
                </div>
                 <div className="w-full h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={userCarbonData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <XAxis dataKey="activity" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} contentStyle={{ backgroundColor: 'hsl(var(--background))' }} />
                            <Bar dataKey="saved" name="CO₂ Saved (kg)" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
