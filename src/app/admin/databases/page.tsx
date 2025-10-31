
'use client';

import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import UsersDatabase from '@/components/admin/databases/users-database';
import VolunteersDatabase from '@/components/admin/databases/volunteers-database';
import ActivitiesDatabase from '@/components/admin/databases/activities-database';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DatabasesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Databases</h1>
        <p className="text-muted-foreground">Manage all your application data from one place.</p>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
        </TabsList>
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Users Database</CardTitle>
              <CardDescription>
                A comprehensive list of all registered users in the system.
              </CardDescription>
            </CardHeader>
            <UsersDatabase />
          </Card>
        </TabsContent>
        <TabsContent value="volunteers">
            <Card>
                <CardHeader>
                    <CardTitle>Volunteers Database</CardTitle>
                    <CardDescription>
                        Details of all individuals who have signed up to volunteer.
                    </CardDescription>
                </CardHeader>
                <VolunteersDatabase />
            </Card>
        </TabsContent>
        <TabsContent value="activities">
            <Card>
                <CardHeader>
                    <CardTitle>Activities Database</CardTitle>
                    <CardDescription>
                        An overview of all past and upcoming activities.
                    </CardDescription>
                </CardHeader>
                <ActivitiesDatabase />
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
