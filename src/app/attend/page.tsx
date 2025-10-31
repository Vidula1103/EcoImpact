
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function AttendSuccessPage() {
  const searchParams = useSearchParams();
  const activityName = searchParams.get('activityName');

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-4rem)] py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <CardTitle className="text-center">Activity Completed!</CardTitle>
          <CardDescription className="text-center">
            Congratulations on completing "{activityName || 'the activity'}". Your participation has been recorded.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4 text-center">
            <p className="text-muted-foreground">You can now generate your certificate for this activity.</p>
            <Button asChild>
                <Link href="/profile/certificates">Go to My Certificates</Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
