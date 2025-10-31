'use client';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Award, Star } from "lucide-react";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { useDoc } from "@/firebase/firestore/use-doc";
import { useCollection } from "@/firebase/firestore/use-collection";
import { doc, collection, query, where } from "firebase/firestore";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import type { ActivityParticipation } from "@/lib/types";

export default function ProfilePage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, `users/${user.uid}`);
    }, [user, firestore]);

    const userActivityQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'activityParticipations'), where('userId', '==', user.uid));
    }, [user, firestore]);

    const userCertificatesQuery = useMemoFirebase(() => {
        if (!user) return null;
        // This query now correctly checks for completed activities to count certificates.
        return query(
            collection(firestore, 'activityParticipations'),
            where('userId', '==', user.uid),
            where('status', '==', 'completed')
        );
    }, [user, firestore]);

    const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);
    const { data: activitiesData, isLoading: areActivitiesLoading } = useCollection<ActivityParticipation>(userActivityQuery);
    const { data: certificatesData, isLoading: areCertificatesLoading } = useCollection<ActivityParticipation>(userCertificatesQuery);

    const isLoading = isUserLoading || isUserDataLoading || areActivitiesLoading || areCertificatesLoading;

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Card>
                    <CardHeader className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <Skeleton className="h-24 w-24 rounded-full" />
                        <div className="flex-grow space-y-2">
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-4 w-64" />
                            <Skeleton className="h-4 w-40" />
                        </div>
                        
                    </CardHeader>
                </Card>
                 <div className="grid gap-6 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Activities Joined</CardTitle>
                            <Star className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-8 w-12" />
                            <Skeleton className="h-4 w-32 mt-1" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Certificates Earned</CardTitle>
                            <Award className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-8 w-12" />
                            <Skeleton className="h-4 w-28 mt-1" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total CO₂ Saved</CardTitle>
                            <Leaf className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                             <Skeleton className="h-8 w-20" />
                            <Skeleton className="h-4 w-36 mt-1" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }
    
    if (!user || !userData) {
        return <p>Please log in to view your profile.</p>;
    }

    const userInitial = user.displayName ? user.displayName.split(' ').map(n => n[0]).join('') : (user.email ? user.email[0].toUpperCase() : 'U');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? ""} />
                        <AvatarFallback>{userInitial}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                        <h1 className="text-3xl font-bold font-headline">{user.displayName}</h1>
                        <p className="text-muted-foreground">{user.email}</p>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Activities Joined</CardTitle>
                        <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{activitiesData?.length ?? 0}</div>
                        <p className="text-xs text-muted-foreground">Total activities participated</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Certificates Earned</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{certificatesData?.length ?? 0}</div>
                        <p className="text-xs text-muted-foreground">For completing activities</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total CO₂ Saved</CardTitle>
                        <Leaf className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{userData.carbonFootprintSaved?.toLocaleString() ?? 0} kg</div>
                        <p className="text-xs text-muted-foreground">Your personal contribution</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
