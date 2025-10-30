'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, doc, getDoc } from "firebase/firestore";
import type { ActivityParticipation } from '@/lib/types';
import type { Activity } from '@/lib/data';
import { activities as staticActivities } from '@/lib/data';
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export default function HistoryPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    // 1. Fetch user's participations
    const userParticipationQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'activityParticipations'), where('userId', '==', user.uid));
    }, [user, firestore]);

    const { data: participations, isLoading: areParticipationsLoading } = useCollection<ActivityParticipation>(userParticipationQuery);

    const [activityDetails, setActivityDetails] = useState<Record<string, Activity>>({});
    const [isActivityLoading, setIsActivityLoading] = useState(false);

    // 2. Fetch details for each participated activity
    useEffect(() => {
        if (participations && participations.length > 0) {
            const fetchActivityDetails = async () => {
                setIsActivityLoading(true);
                const details: Record<string, Activity> = {};
                const activityIds = participations.map(p => p.activityId);

                // For this example, we'll find the activity from the static data.
                // In a real app, you would fetch each activity doc from Firestore.
                // For example:
                // for (const id of activityIds) {
                //     const docRef = doc(firestore, 'activities', id);
                //     const docSnap = await getDoc(docRef);
                //     if (docSnap.exists()) {
                //         details[id] = { id: docSnap.id, ...docSnap.data() } as Activity;
                //     }
                // }

                for (const id of activityIds) {
                    const activity = staticActivities.find(a => a.id === id);
                    if (activity) {
                        details[id] = activity;
                    }
                }
                
                setActivityDetails(details);
                setIsActivityLoading(false);
            };
            fetchActivityDetails();
        }
    }, [participations, firestore]);

    const isLoading = isUserLoading || areParticipationsLoading || isActivityLoading;

    const userActivities = participations ? participations.map(p => activityDetails[p.activityId]).filter(Boolean) : [];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Activity History</CardTitle>
                <CardDescription>A record of all the environmental activities you've participated in.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {isLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                           <div className="space-y-2">
                                <Skeleton className="h-5 w-48" />
                                <Skeleton className="h-4 w-64" />
                           </div>
                           <Skeleton className="h-6 w-20" />
                        </div>
                    ))
                ) : userActivities.length > 0 ? (
                    userActivities.map(activity => (
                        <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <h3 className="font-semibold">{activity.name}</h3>
                                <div className="flex items-center text-sm text-muted-foreground mt-1">
                                    <Calendar className="mr-2 h-4 w-4" />
                                    <span>{new Date(activity.date).toLocaleDateString()}</span>
                                    <span className="mx-2">|</span>
                                    <MapPin className="mr-2 h-4 w-4" />
                                    <span>{activity.location}</span>
                                </div>
                            </div>
                            <Badge variant={activity.type === 'past' ? 'secondary' : 'default'}>
                                {activity.type === 'past' ? 'Completed' : 'Joined'}
                            </Badge>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-muted-foreground">You haven't participated in any activities yet. <Link href="/activities" className="text-primary underline">Join one today!</Link></p>
                )}
            </CardContent>
        </Card>
    );
}
