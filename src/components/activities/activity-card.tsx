"use client";

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, User, ArrowRight } from 'lucide-react';
import type { Activity } from '@/lib/data';
import { getImageById } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { useToast } from "@/hooks/use-toast"
import { useAuth, useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';

type ActivityCardProps = {
  activity: Activity;
};

export default function ActivityCard({ activity }: ActivityCardProps) {
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const [isJoining, setIsJoining] = useState(false);
  const activityImage = getImageById(activity.imageId);
  
  const handleJoin = async () => {
    if (!auth.currentUser) {
      toast({
        variant: 'destructive',
        title: 'Not Logged In',
        description: 'You must be logged in to join an activity.',
      });
      return;
    }
    
    setIsJoining(true);
    try {
      await addDoc(collection(firestore, 'activityParticipations'), {
        userId: auth.currentUser.uid,
        activityId: activity.id,
        participationDate: serverTimestamp(),
      });

      toast({
        title: 'Successfully Joined!',
        description: `You've signed up for ${activity.name}. Check your email for confirmation.`,
      });
    } catch (error) {
      console.error('Error joining activity:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not sign you up for the activity. Please try again.',
      });
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 w-full">
        {activityImage && (
          <Image
            src={activityImage.imageUrl}
            alt={activityImage.description}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={activityImage.imageHint}
          />
        )}
        {activity.type === 'upcoming' && <Badge className="absolute top-2 right-2">Upcoming</Badge>}
      </div>
      <CardHeader>
        <CardTitle className="font-headline">{activity.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <p className="text-sm text-muted-foreground">{activity.description}</p>
        <div className="flex items-center text-sm text-foreground/80">
          <Calendar className="mr-2 h-4 w-4" />
          <span>{new Date(activity.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="flex items-center text-sm text-foreground/80">
          <MapPin className="mr-2 h-4 w-4" />
          <span>{activity.location}</span>
        </div>
        <div className="flex items-center text-sm text-foreground/80">
          <User className="mr-2 h-4 w-4" />
          <span>Leader: {activity.leader.name}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={handleJoin} disabled={activity.type === 'past' || isJoining}>
          {isJoining ? 'Joining...' : (activity.type === 'upcoming' ? 'Join Activity' : 'View Details')}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
