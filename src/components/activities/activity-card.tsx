"use client";

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, User, ArrowRight, Loader2 } from 'lucide-react';
import type { Activity } from '@/lib/data';
import { getImageById } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { useToast } from "@/hooks/use-toast"
import { useUser, useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useRouter } from 'next/navigation';


type ActivityCardProps = {
  activity: Activity;
};

const registrationSchema = z.object({
  contactNumber: z.string().min(10, { message: "Please enter a valid phone number." }),
  age: z.coerce.number().min(16, { message: "You must be at least 16 to register." }),
});

export default function ActivityCard({ activity }: ActivityCardProps) {
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [isJoining, setIsJoining] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const activityImage = getImageById(activity.imageId);

  const form = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      contactNumber: "",
      age: 18,
    },
  });

  const handleTriggerClick = () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Not Logged In',
        description: 'You must be logged in to join an activity.',
      });
      router.push('/login');
    } else {
      setIsDialogOpen(true);
    }
  };
  
  const handleRegister = async (values: z.infer<typeof registrationSchema>) => {
    // Redundant check, but good for safety
    if (!user) {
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
        userId: user.uid,
        userName: user.displayName,
        userEmail: user.email,
        userContact: values.contactNumber,
        userAge: values.age,
        activityId: activity.id,
        activityName: activity.name,
        participationDate: serverTimestamp(),
        status: 'registered',
      });

      toast({
        title: 'Successfully Registered!',
        description: `You've signed up for ${activity.name}. We'll be in touch with more details.`,
      });
      setIsDialogOpen(false);
      form.reset();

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
          <span>Leader: {activity.leader.name} ({activity.leader.contact})</span>
        </div>
      </CardContent>
      <CardFooter>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
             <Button 
                className="w-full" 
                onClick={handleTriggerClick}
                disabled={activity.type === 'past' || isJoining || isUserLoading}
              >
                {isUserLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Checking status...
                  </>
                ) : isJoining ? (
                  'Joining...'
                ) : (activity.type === 'upcoming' ? 'Join Activity' : 'View Details')}
                {!isUserLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Register for {activity.name}</DialogTitle>
              <DialogDescription>
                Please confirm your details to register for this activity.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleRegister)} className="grid gap-4 py-4">
                 <div className="grid gap-2">
                    <Label>Name</Label>
                    <Input disabled value={user?.displayName ?? 'Not logged in'} />
                </div>
                 <div className="grid gap-2">
                    <Label>Email</Label>
                    <Input disabled value={user?.email ?? 'Not logged in'} />
                </div>
                <FormField
                  control={form.control}
                  name="contactNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Your phone number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Your age" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit" disabled={isJoining}>
                    {isJoining ? 'Registering...' : 'Confirm Registration'}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
