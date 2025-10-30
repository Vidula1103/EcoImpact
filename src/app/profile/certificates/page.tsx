'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Award } from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc, getDoc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import type { Activity } from "@/lib/data";

interface Certificate {
    id: string;
    activityId: string;
    dateIssued: string;
    certificateUrl: string;
}

export default function CertificatesPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const certificatesQuery = useMemoFirebase(() => {
        if (!user) return null;
        return collection(firestore, `users/${user.uid}/certificates`);
    }, [user, firestore]);

    const { data: certificatesData, isLoading: areCertificatesLoading } = useCollection<Certificate>(certificatesQuery);

    const [activityDetails, setActivityDetails] = useState<Record<string, Activity>>({});
    const [isActivityLoading, setIsActivityLoading] = useState(false);

    useEffect(() => {
        if (certificatesData) {
            const fetchActivityDetails = async () => {
                setIsActivityLoading(true);
                const details: Record<string, Activity> = {};
                for (const cert of certificatesData) {
                    if (!activityDetails[cert.activityId]) {
                        const activityRef = doc(firestore, 'activities', cert.activityId);
                        const activitySnap = await getDoc(activityRef);
                        if (activitySnap.exists()) {
                            details[cert.activityId] = activitySnap.data() as Activity;
                        }
                    }
                }
                setActivityDetails(prev => ({...prev, ...details}));
                setIsActivityLoading(false);
            };
            fetchActivityDetails();
        }
    }, [certificatesData, firestore, activityDetails]);
    
    const isLoading = isUserLoading || areCertificatesLoading || isActivityLoading;

    return (
        <Card>
            <CardHeader>
                <CardTitle>My Certificates</CardTitle>
                <CardDescription>Download your certificates for completed activities.</CardDescription>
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
                           <Skeleton className="h-10 w-32" />
                        </div>
                    ))
                ) : certificatesData && certificatesData.length > 0 ? (
                    certificatesData.map(certificate => {
                        const activity = activityDetails[certificate.activityId];
                        return (
                            <div key={certificate.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg">
                                <div className="flex items-center mb-2 sm:mb-0">
                                    <Award className="h-8 w-8 text-primary mr-4" />
                                    <div>
                                        <h3 className="font-semibold">Certificate of Completion</h3>
                                        {activity ? (
                                            <p className="text-sm text-muted-foreground">For: {activity.name} on {new Date(certificate.dateIssued).toLocaleDateString()}</p>
                                        ) : (
                                            <p className="text-sm text-muted-foreground">Loading activity details...</p>
                                        )}
                                    </div>
                                </div>
                                <Button variant="outline" asChild>
                                    <a href={certificate.certificateUrl} target="_blank" rel="noopener noreferrer">
                                        <Download className="mr-2 h-4 w-4" />
                                        Download PDF
                                    </a>
                                </Button>
                            </div>
                        )
                    })
                ) : (
                     <p className="text-center text-muted-foreground">No certificates earned yet. Complete an activity to get your first one!</p>
                )}
            </CardContent>
        </Card>
    );
}
