
'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { activities } from '@/lib/data';
import QRCode from 'qrcode.react';
import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function ActivityQRPage() {
  const params = useParams();
  const activityId = params.activityId as string;
  const [activity, setActivity] = useState<(typeof activities)[0] | undefined>();
  const [qrValue, setQrValue] = useState('');
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    const foundActivity = activities.find(a => a.id === activityId);
    setActivity(foundActivity);
    if (foundActivity) {
      setOrigin(window.location.origin);
      setQrValue(`${window.location.origin}/attend?activityId=${foundActivity.id}&leaderId=${foundActivity.leader.id}`);
    }
  }, [activityId]);

  return (
    <div className="container mx-auto max-w-2xl py-12">
       <div className="mb-8">
        <Button variant="ghost" asChild>
            <Link href="/admin/activities">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Activities
            </Link>
        </Button>
      </div>

      {activity ? (
        <Card>
          <CardHeader>
            <CardTitle>QR Code for: {activity.name}</CardTitle>
            <CardDescription>
              Volunteers can scan this code with their phone camera to mark their attendance.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center space-y-6 p-8">
            <div className="p-4 bg-white rounded-lg border">
              {qrValue ? (
                <QRCode value={qrValue} size={256} />
              ) : (
                <Skeleton className="h-[256px] w-[256px]" />
              )}
            </div>
            <div className="text-center">
              <p className="font-semibold">Scan to Record Attendance</p>
              <p className="text-sm text-muted-foreground">
                URL: {origin}/attend?activityId={activity.id}
              </p>
            </div>
             <p className="text-xs text-center text-muted-foreground p-4 bg-secondary rounded-md">
                <strong>Instructions for Leaders:</strong> Display this QR code on a screen or print it out for volunteers to scan upon successful completion of the activity.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Loading Activity...</CardTitle>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
