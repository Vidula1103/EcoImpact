
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, FileText } from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { activities } from "@/lib/data";
import Link from "next/link";
import type { ActivityParticipation } from "@/lib/types";

export default function CertificatesPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const completedParticipationQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(
          collection(firestore, 'activityParticipations'),
          where('userId', '==', user.uid),
          where('status', '==', 'completed')
        );
    }, [user, firestore]);

    const { data: completedParticipations, isLoading: areParticipationsLoading } = useCollection<ActivityParticipation>(completedParticipationQuery);
    
    const isLoading = isUserLoading || areParticipationsLoading;

    return (
        <Card>
            <CardHeader>
                <CardTitle>My Certificates</CardTitle>
                <CardDescription>Generate and download your certificates for completed activities.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {isLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                           <div className="flex items-center gap-4">
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-48" />
                                    <Skeleton className="h-4 w-64" />
                                </div>
                           </div>
                           <Skeleton className="h-10 w-40" />
                        </div>
                    ))
                ) : completedParticipations && completedParticipations.length > 0 ? (
                    completedParticipations.map(participation => {
                        const activity = activities.find(a => a.id === participation.activityId);
                        if (!activity) return null;
                        
                        return (
                            <div key={participation.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg hover:bg-secondary/50 transition-colors">
                                <div className="flex items-center mb-4 sm:mb-0">
                                    <Award className="h-8 w-8 text-primary mr-4" />
                                    <div>
                                        <h3 className="font-semibold">{activity.name}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Completed on: {participation.participationDate ? (typeof participation.participationDate === 'string' ? new Date(participation.participationDate) : new Date(participation.participationDate.seconds * 1000)).toLocaleDateString() : 'N/A'}
                                        </p>
                                    </div>
                                </div>
                                <Button asChild>
                                    <Link href={`/profile/certificates/${participation.activityId}`}>
                                        <FileText className="mr-2 h-4 w-4" />
                                        View Certificate
                                    </Link>
                                </Button>
                            </div>
                        )
                    })
                ) : (
                     <p className="text-center text-muted-foreground py-8">No certificates available. Complete an activity and mark your attendance to earn one!</p>
                )}
            </CardContent>
        </Card>
    );
}
