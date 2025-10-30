
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useUser, useFirestore } from '@/firebase';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { collection, addDoc, serverTimestamp, query, where, getDocs, doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { activities } from '@/lib/data';
import Link from 'next/link';

type Status = 'loading' | 'success' | 'error' | 'already_exists';

export default function AttendPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const activityId = searchParams.get('activityId');
  const leaderId = searchParams.get('leaderId'); // Though not used in logic, it's good to have

  const [status, setStatus] = useState<Status>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const activity = activities.find(a => a.id === activityId);

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait until user object is resolved
    }

    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Required',
        description: 'You must be logged in to record attendance.',
      });
      router.push(`/login?redirect=/attend?activityId=${activityId}`);
      return;
    }

    if (!activityId) {
      setErrorMessage('Invalid URL. Activity ID is missing.');
      setStatus('error');
      return;
    }
    
    const recordAttendance = async () => {
      try {
        // 1. Check for duplicate attendance
        const attendanceQuery = query(
          collection(firestore, 'attendance'),
          where('userId', '==', user.uid),
          where('activityId', '==', activityId)
        );
        const querySnapshot = await getDocs(attendanceQuery);

        if (!querySnapshot.empty) {
          setStatus('already_exists');
          return;
        }

        // 2. Record new attendance
        await addDoc(collection(firestore, 'attendance'), {
          userId: user.uid,
          activityId: activityId,
          leaderId: leaderId,
          timestamp: serverTimestamp(),
          status: 'completed',
        });
        
        // 3. Mark participation as 'completed'
        const participationQuery = query(
            collection(firestore, 'activityParticipations'),
            where('userId', '==', user.uid),
            where('activityId', '==', activityId)
        );
        const participationSnapshot = await getDocs(participationQuery);

        if (!participationSnapshot.empty) {
            const participationDoc = participationSnapshot.docs[0];
            await setDoc(doc(firestore, 'activityParticipations', participationDoc.id), {
                status: 'completed'
            }, { merge: true });
        }


        toast({
          title: 'Attendance Recorded!',
          description: `Your attendance for "${activity?.name}" has been recorded.`,
          className: 'bg-green-100 border-green-400 text-green-800'
        });

        setStatus('success');
      } catch (err) {
        console.error('Attendance recording failed:', err);
        setErrorMessage('Failed to record attendance. Please try again.');
        setStatus('error');
      }
    };

    recordAttendance();
  }, [user, isUserLoading, activityId, leaderId, firestore, router, toast, activity]);

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Verifying and recording your attendance...</p>
          </div>
        );
      case 'success':
        return (
          <div className="flex flex-col items-center gap-4 text-center">
            <CheckCircle className="h-12 w-12 text-green-500" />
            <p className="text-lg font-semibold">Your attendance for "{activity?.name}" has been recorded successfully.</p>
            <p className="text-muted-foreground">You can now generate your certificate from your profile.</p>
            <Button asChild>
                <Link href="/profile/certificates">Go to My Certificates</Link>
            </Button>
          </div>
        );
      case 'already_exists':
        return (
          <div className="flex flex-col items-center gap-4 text-center">
            <AlertTriangle className="h-12 w-12 text-yellow-500" />
            <p className="text-lg font-semibold">Attendance Already Recorded</p>
            <p className="text-muted-foreground">You have already marked your attendance for "{activity?.name}".</p>
             <Button asChild>
                <Link href="/profile/history">View Activity History</Link>
            </Button>
          </div>
        );
      case 'error':
        return (
          <div className="flex flex-col items-center gap-4 text-center">
            <XCircle className="h-12 w-12 text-destructive" />
            <p className="text-lg font-semibold">An Error Occurred</p>
            <p className="text-muted-foreground">{errorMessage}</p>
          </div>
        );
    }
  };

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-4rem)] py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Activity Attendance</CardTitle>
          <CardDescription className="text-center">
            {activity ? `Processing attendance for: ${activity.name}` : 'Processing attendance...'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center p-8">
            {renderContent()}
        </CardContent>
      </Card>
    </div>
  );
}
