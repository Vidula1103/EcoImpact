
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import ActivityCard from '@/components/activities/activity-card';
import { activities } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ActivitiesPage() {
  const router = useRouter();
  const upcomingActivities = activities.filter(a => a.type === 'upcoming');
  const pastActivities = activities.filter(a => a.type === 'past');

  return (
    <div className="container mx-auto px-4 py-12">
       <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
          Explore Our Activities
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
          Find an event that inspires you. Join our community in making a tangible impact.
        </p>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingActivities.length > 0 ? (
              upcomingActivities.map(activity => (
                <ActivityCard key={activity.id} activity={activity} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground">No upcoming activities scheduled. Check back soon!</p>
            )}
          </div>
        </TabsContent>
        <TabsContent value="past">
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastActivities.length > 0 ? (
              pastActivities.map(activity => (
                <ActivityCard key={activity.id} activity={activity} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground">No past activities to show.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
