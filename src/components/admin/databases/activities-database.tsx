
'use client';

import * as React from 'react';
import { useMemo, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Download, MoreHorizontal, Pencil, ShieldCheck, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { activities as staticActivities } from '@/lib/data';
import { CardContent } from '@/components/ui/card';
import { format } from 'date-fns';
import { useDoc, useUser, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { collection, doc } from 'firebase/firestore';


type Activity = (typeof staticActivities)[0] & { participants: string[] };

export default function ActivitiesDatabase() {
    const firestore = useFirestore();
    const { user: authUser, isUserLoading } = useUser();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterMonth, setFilterMonth] = useState('All');

    const adminRoleDocRef = useMemoFirebase(() => {
        if (!authUser) return null;
        return doc(firestore, 'roles_admin', authUser.uid);
    }, [authUser, firestore]);
    
    const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleDocRef);
    const isAdmin = useMemo(() => !!adminRole, [adminRole]);

    const activitiesQuery = useMemoFirebase(() => {
        if (!isAdmin) return null;
        return collection(firestore, 'admin_databases_activities');
    }, [firestore, isAdmin]);

    const { data: activities, isLoading: areActivitiesLoading } = useCollection<Activity>(activitiesQuery as any);

    const isLoading = isUserLoading || isAdminRoleLoading || areActivitiesLoading;

    const filteredActivities = useMemo(() => {
        const sourceActivities = activities || staticActivities; // Use live data if available, else fall back to static
        return sourceActivities.filter(activity => {
            const matchesSearch = activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  activity.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  activity.leader.name.toLowerCase().includes(searchTerm.toLowerCase());
            
            const activityDate = new Date(activity.date);
            const matchesMonth = filterMonth === 'All' || activityDate.toLocaleString('default', { month: 'long' }) === filterMonth;

            return matchesSearch && matchesMonth;
        });
    }, [activities, searchTerm, filterMonth]);
    
    const renderNoPermissions = () => (
        <div className="text-center text-muted-foreground p-8 bg-secondary rounded-lg col-span-full">
            <ShieldCheck className="mx-auto h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold">Admin Permissions Required</h3>
            <p>You do not have permission to view this database.</p>
        </div>
    );


    return (
        <CardContent>
            {isLoading ? (
                 <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                        <Skeleton className="h-10 w-full max-w-sm" />
                        <Skeleton className="h-10 w-[180px]" />
                        <Skeleton className="h-10 w-32 ml-auto" />
                    </div>
                     <Skeleton className="h-64 w-full" />
                </div>
            ) : !isAdmin ? (
                renderNoPermissions()
            ) : (
            <>
             <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                <Input
                    placeholder="Search by name, location, or leader..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                />
                <Select value={filterMonth} onValueChange={setFilterMonth}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by month" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Months</SelectItem>
                        <SelectItem value="July">July</SelectItem>
                        <SelectItem value="August">August</SelectItem>
                        <SelectItem value="September">September</SelectItem>
                        <SelectItem value="October">October</SelectItem>
                    </SelectContent>
                </Select>
                 <Button variant="outline" className="ml-auto">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Activity Name</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Leader</TableHead>
                        <TableHead>Participants</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredActivities.length > 0 ? (
                        filteredActivities.map(activity => (
                            <TableRow key={activity.id}>
                                <TableCell>{activity.name}</TableCell>
                                <TableCell>{format(new Date(activity.date), 'PPP')} at {activity.time}</TableCell>
                                <TableCell>{activity.location}</TableCell>
                                <TableCell>{activity.leader.name}</TableCell>
                                <TableCell>{(activity as any).participants?.length || Math.floor(Math.random() * 50) + 10}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem><Pencil className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center">No activities found.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            </>
            )}
        </CardContent>
    );
}
