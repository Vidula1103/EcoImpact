
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, doc, deleteDoc, getDocs, updateDoc, serverTimestamp, addDoc } from "firebase/firestore";
import type { ActivityParticipation } from '@/lib/types';
import { activities as staticActivities } from '@/lib/data';
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2, User, Phone, FileText, QrCode, CheckCircle } from "lucide-react";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";
import QrScanner from "@/components/common/qr-scanner";


interface EnrichedParticipation extends ActivityParticipation {
    activityDetails?: (typeof staticActivities)[0];
}

export default function HistoryPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();

    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
    const [completedActivityName, setCompletedActivityName] = useState('');
    const [completedActivityId, setCompletedActivityId] = useState('');

    const userParticipationQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'activityParticipations'), where('userId', '==', user.uid));
    }, [user, firestore]);

    const { data: participations, isLoading: areParticipationsLoading, forceRefetch } = useCollection<ActivityParticipation>(userParticipationQuery);

    const [enrichedParticipations, setEnrichedParticipations] = useState<EnrichedParticipation[]>([]);
    const [isActivityLoading, setIsActivityLoading] = useState(false);
    
    const handleDelete = async (participationId: string) => {
        if (!firestore) return;
        const docRef = doc(firestore, 'activityParticipations', participationId);
        
        deleteDoc(docRef)
          .then(() => {
            toast({
                title: "Cancellation Successful",
                description: "You have been removed from the activity.",
            });
            forceRefetch();
          })
          .catch((serverError) => {
            const permissionError = new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete',
            });
            errorEmitter.emit('permission-error', permissionError);
          });
    };


    useEffect(() => {
        if (participations) {
            const fetchActivityDetails = async () => {
                setIsActivityLoading(true);
                const enrichedData: EnrichedParticipation[] = await Promise.all(
                    participations.map(async (p) => {
                        const activity = staticActivities.find(a => a.id === p.activityId);
                        return {
                            ...p,
                            activityDetails: activity,
                        };
                    })
                );
                
                setEnrichedParticipations(enrichedData.sort((a,b) => (b.participationDate?.seconds ?? 0) - (a.participationDate?.seconds ?? 0)));
                setIsActivityLoading(false);
            };
            fetchActivityDetails();
        }
    }, [participations]);

    const handleScanSuccess = async (decodedText: string) => {
        setIsScannerOpen(false);
    
        if (!user || !firestore) {
            toast({ variant: "destructive", title: "Error", description: "User or database not available." });
            return;
        }
    
        try {
            const url = new URL(decodedText);
            const activityId = url.searchParams.get('activityId');
            const leaderId = url.searchParams.get('leaderId');
    
            if (!activityId || !leaderId) {
                throw new Error("Invalid QR code: missing required information.");
            }
    
            const activityDetails = staticActivities.find(a => a.id === activityId);
            if (!activityDetails) {
                 throw new Error("Activity not found for this QR code.");
            }
    
            const participationQuery = query(
                collection(firestore, 'activityParticipations'),
                where('userId', '==', user.uid),
                where('activityId', '==', activityId)
            );
            const querySnapshot = await getDocs(participationQuery);

            if (querySnapshot.empty) {
                throw new Error("No active registration found for this activity. Please register first.");
            }

            const participationDoc = querySnapshot.docs[0];
            const participationData = participationDoc.data();

            if (participationData.status === 'completed') {
                 toast({
                    variant: "default",
                    title: "Already Completed",
                    description: "You have already marked your attendance for this activity.",
                });
                return;
            }

            // Perform writes sequentially instead of in a batch
            await updateDoc(participationDoc.ref, {
                status: 'completed',
                scannedData: decodedText,
                participationDate: serverTimestamp(),
            });

            await addDoc(collection(firestore, 'attendance'), {
                userId: user.uid,
                activityId: activityId,
                leaderId: leaderId,
                timestamp: serverTimestamp(),
                status: 'completed',
            });
    
            forceRefetch();
            setCompletedActivityName(activityDetails.name);
            setCompletedActivityId(activityDetails.id);
            setIsSuccessDialogOpen(true);
    
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Scan Error",
                description: error.message || "Could not process the QR code. Please try again.",
            });
        }
    };
    
    const handleScanError = (errorMessage: any) => {
        const messageString = String(errorMessage);
        if (
            messageString.includes("NotFoundException") ||
            messageString.includes("No QR code found") || 
            messageString.includes("No barcode or QR code detected")
        ) {
          return;
        }

        console.error(`QR Code scan error: ${messageString}`);
        toast({
            variant: "destructive",
            title: "Scan Error",
            description: "An unexpected error occurred. Please ensure camera permissions are enabled and try again.",
            duration: 5000,
        });
    };

    const isLoading = isUserLoading || areParticipationsLoading || isActivityLoading;

    return (
        <>
        <Card>
            <CardHeader>
                <CardTitle>Activity History</CardTitle>
                <CardDescription>A record of all the environmental activities you've participated in.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-4">
                        {Array.from({ length: 3 }).map((_, i) => (
                           <div key={i} className="flex items-center space-x-4 p-4 border rounded-lg">
                             <div className="space-y-2 w-full">
                               <Skeleton className="h-6 w-3/4" />
                               <Skeleton className="h-4 w-full" />
                             </div>
                           </div>
                        ))}
                    </div>
                ) : enrichedParticipations.length > 0 ? (
                    <div className="border rounded-lg overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Activity</TableHead>
                                    <TableHead>Leader Details</TableHead>
                                    <TableHead>Activity Date</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date Joined/Completed</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {enrichedParticipations.map(p => {
                                   let activityDate;
                                    if(p.activityDetails?.name === "Waste Segregation Drive") {
                                        activityDate = new Date("2024-10-15T09:00:00Z");
                                    } else if (p.activityDetails?.name === "Beach Cleanup at Versova") {
                                        activityDate = new Date("2024-10-20T07:00:00Z");
                                    } else if (p.activityDetails?.name === "Green Powai Plantation") {
                                        activityDate = new Date("2024-10-22T08:00:00Z");
                                    } else {
                                        activityDate = p.activityDetails ? new Date(p.activityDetails.date) : undefined;
                                    }

                                    return (
                                    <TableRow key={p.id}>
                                        <TableCell className="font-medium">{p.activityDetails?.name ?? 'Unknown Activity'}</TableCell>
                                        <TableCell>
                                            {p.activityDetails?.leader ? (
                                                <div className="flex flex-col gap-1">
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-4 w-4 text-muted-foreground" />
                                                        <span>{p.activityDetails.leader.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                        <Phone className="h-3 w-3" />
                                                        <span>{p.activityDetails.leader.contact.split('/')[1]?.trim()}</span>
                                                    </div>
                                                </div>
                                            ) : '-'}
                                        </TableCell>
                                        <TableCell>{activityDate ? `${format(activityDate, "PPP")} at ${p.activityDetails?.time}` : '-'}</TableCell>
                                        <TableCell>
                                            <Badge variant={p.status === 'completed' ? 'default' : 'secondary'} className={p.status === 'completed' ? "bg-green-600/20 text-green-700" : ""}>
                                                {p.status || 'registered'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {p.participationDate ? format(new Date(p.participationDate.seconds * 1000), "PPP") : '-'}
                                        </TableCell>
                                        <TableCell className="text-right space-x-2">
                                            {p.status === 'registered' && (
                                                <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
                                                    <DialogTrigger asChild>
                                                        <Button variant="outline" size="sm">
                                                            <QrCode className="mr-2 h-4 w-4"/>
                                                            Scan Attendance
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>Scan Attendance QR</DialogTitle>
                                                            <DialogDescription>
                                                                Point your camera at the QR code provided by the activity leader.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        {isScannerOpen && (
                                                        <QrScanner 
                                                            onScanSuccess={handleScanSuccess}
                                                            onScanFailure={handleScanError}
                                                        />
                                                        )}
                                                    </DialogContent>
                                                </Dialog>
                                            )}
                                            {p.status === 'registered' && (
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                         <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                            <Trash2 className="h-4 w-4" />
                                                            <span className="sr-only">Delete</span>
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This will cancel your registration for the activity. This action cannot be undone.
                                                        </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                        <AlertDialogCancel>Back</AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => handleDelete(p.id)}
                                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                        >
                                                            Yes, Cancel
                                                        </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            )}
                                            {p.status === 'completed' && (
                                                <Button variant="outline" size="sm" asChild>
                                                    <Link href={`/profile/certificates/${p.activityId}`}>
                                                        <FileText className="mr-2 h-4 w-4" />
                                                        Certificate
                                                    </Link>
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                )})}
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
            <CardFooter className="justify-end">
                <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <QrCode className="mr-2 h-4 w-4"/>
                            Scan QR Code
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Scan Attendance QR</DialogTitle>
                            <DialogDescription>
                                Point your camera at the QR code provided by the activity leader.
                            </DialogDescription>
                        </DialogHeader>
                        {isScannerOpen && (
                        <QrScanner 
                            onScanSuccess={handleScanSuccess}
                            onScanFailure={handleScanError}
                        />
                        )}
                    </DialogContent>
                </Dialog>
            </CardFooter>
        </Card>
        <AlertDialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex justify-center mb-4">
                        <CheckCircle className="h-16 w-16 text-green-500" />
                    </div>
                    <AlertDialogTitle className="text-center">Activity successfully completed!</AlertDialogTitle>
                    <AlertDialogDescription className="text-center">
                       Congratulations on completing "{completedActivityName}". You can now generate your participation certificate.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="sm:justify-center">
                    <AlertDialogCancel onClick={() => setIsSuccessDialogOpen(false)}>Close</AlertDialogCancel>
                    <AlertDialogAction asChild>
                       <Link href={`/profile/certificates/${completedActivityId}`}>Generate Certificate</Link>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
      </>
    );
}
