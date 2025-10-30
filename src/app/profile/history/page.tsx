'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, doc, getDoc } from "firebase/firestore";
import type { ActivityParticipation } from '@/lib/types';
import type { Activity } from '@/lib/data';
import { activities as staticActivities } from '@/lib/data';
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";

interface EnrichedParticipation extends ActivityParticipation {
    activityDetails?: Activity;
}

export default function HistoryPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    // 1. Fetch user's participations
    const userParticipationQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'activityParticipations'), where('userId', '==', user.uid));
    }, [user, firestore]);

    const { data: participations, isLoading: areParticipationsLoading } = useCollection<ActivityParticipation>(userParticipationQuery);

    const [enrichedParticipations, setEnrichedParticipations] = useState<EnrichedParticipation[]>([]);
    const [isActivityLoading, setIsActivityLoading] = useState(false);

    // 2. Fetch details for each participated activity
    useEffect(() => {
        if (participations && participations.length > 0) {
            const fetchActivityDetails = async () => {
                setIsActivityLoading(true);
                const enrichedData: EnrichedParticipation[] = await Promise.all(
                    participations.map(async (p) => {
                        // For this example, we'll find the activity from the static data.
                        // In a real app, you would fetch each activity doc from Firestore.
                        const activity = staticActivities.find(a => a.id === p.activityId);
                        
                        // If you were fetching from Firestore:
                        // const docRef = doc(firestore, 'activities', p.activityId);
                        // const docSnap = await getDoc(docRef);
                        // const activity = docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } as Activity : undefined;
                        
                        return {
                            ...p,
                            activityDetails: activity,
                        };
                    })
                );
                
                setEnrichedParticipations(enrichedData);
                setIsActivityLoading(false);
            };
            fetchActivityDetails();
        } else if (participations) {
            setEnrichedParticipations([]);
        }
    }, [participations, firestore]);

    const isLoading = isUserLoading || areParticipationsLoading || isActivityLoading;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Activity History</CardTitle>
                <CardDescription>A record of all the environmental activities you've participated in, along with your registration details.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-4">
                        {Array.from({ length: 3 }).map((_, i) => (
                           <div key={i} className="flex items-center space-x-4">
                             <div className="space-y-2 w-full">
                               <Skeleton className="h-4 w-full" />
                               <Skeleton className="h-4 w-[90%]" />
                             </div>
                           </div>
                        ))}
                    </div>
                ) : enrichedParticipations.length > 0 ? (
                    <div className="border rounded-lg">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Activity</TableHead>
                                    <TableHead>Location</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date Joined</TableHead>
                                    <TableHead>Your Contact</TableHead>
                                    <TableHead>Your Age</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {enrichedParticipations.map(p => (
                                    <TableRow key={p.id}>
                                        <TableCell className="font-medium">{p.activityDetails?.name ?? 'Unknown Activity'}</TableCell>
                                        <TableCell>{p.activityDetails?.location ?? '-'}</TableCell>
                                        <TableCell>
                                            <Badge variant={p.activityDetails?.type === 'past' ? 'secondary' : 'default'}>
                                                {p.activityDetails?.type === 'past' ? 'Completed' : 'Joined'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {p.participationDate ? format(new Date(p.participationDate.seconds * 1000), "PPP") : '-'}
                                        </TableCell>
                                        <TableCell>{p.userContact ?? '-'}</TableCell>
                                        <TableCell>{p.userAge ?? '-'}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-8">
                        <p>You haven't participated in any activities yet.</p>
                        <Button variant="link" asChild className="mt-2">
                           <Link href="/activities">Join one today!</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
