
'use client';

import { useMemo, useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format, getMonth } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import type { ActivityParticipation } from '@/lib/types';
import { mockRegistrations } from '@/lib/mock-registrations';
import { activities } from '@/lib/data';


export default function AdminUsersPage() {
    const firestore = useFirestore();

    const [filterMonth, setFilterMonth] = useState('all');

    const registrationsQuery = useMemoFirebase(() => {
        return query(collection(firestore, 'activityParticipations'));
    }, [firestore]);

    const { data: liveRegistrations, isLoading } = useCollection<ActivityParticipation>(registrationsQuery);

    const combinedRegistrations = useMemo(() => {
        const allRegistrations = [...(liveRegistrations || [])];
        const liveRegEmails = new Set(allRegistrations.map(r => r.userEmail));
        
        const mockRegsToAdd = mockRegistrations.filter(
            reg => !liveRegEmails.has(reg.userEmail)
        );

        return [...allRegistrations, ...mockRegsToAdd];
    }, [liveRegistrations]);

    const filteredRegistrations = useMemo(() => {
        if (!combinedRegistrations) return [];
        if (filterMonth === 'all') return combinedRegistrations;
        
        const monthIndex = parseInt(filterMonth);
        return combinedRegistrations.filter(reg => {
            if (!reg.participationDate) return false;
            const regDate = typeof reg.participationDate === 'string' ? new Date(reg.participationDate) : new Date(reg.participationDate.seconds * 1000);
            return getMonth(regDate) === monthIndex;
        });
    }, [combinedRegistrations, filterMonth]);
    
    const monthOptions = useMemo(() => {
        const months = new Set<number>();
        combinedRegistrations?.forEach(reg => {
            if(reg.participationDate) {
                const regDate = typeof reg.participationDate === 'string' ? new Date(reg.participationDate) : new Date(reg.participationDate.seconds * 1000);
                months.add(getMonth(regDate));
            }
        });
        const sortedMonths = Array.from(months).sort((a,b) => a - b);
        return sortedMonths.map(monthIndex => ({
            value: monthIndex.toString(),
            label: format(new Date(2000, monthIndex, 1), 'MMMM')
        }))
    }, [combinedRegistrations]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline mt-2">Manage Users</h1>
                    <p className="text-muted-foreground">View and manage all registered users for activities.</p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Registered Users</CardTitle>
                    <div className="flex items-center justify-between">
                        <CardDescription>A list of all users who have signed up for activities.</CardDescription>
                        <Select onValueChange={setFilterMonth} defaultValue="all">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by month" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Months</SelectItem>
                                {monthOptions.map(month => (
                                    <SelectItem key={month.value} value={month.value}>{month.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Activity</TableHead>
                                <TableHead>Registration Date</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                Array.from({ length: 10 }).map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell><Skeleton className="h-8 w-32" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-48" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-32" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-20" /></TableCell>
                                    </TableRow>
                                ))
                            ) : filteredRegistrations.length > 0 ? (
                                filteredRegistrations.map(reg => {
                                    const activity = activities.find(a => a.id === reg.activityId);
                                    return (
                                        <TableRow key={reg.id}>
                                            <TableCell className="font-medium flex items-center gap-2">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage src={`https://picsum.photos/seed/${reg.userName?.split(' ')[0]}/100/100`} alt={reg.userName} />
                                                    <AvatarFallback>{reg.userName?.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                                </Avatar>
                                                {reg.userName}
                                            </TableCell>
                                            <TableCell>{reg.userEmail}</TableCell>
                                            <TableCell>{reg.userContact ?? 'N/A'}</TableCell>
                                            <TableCell>{activity?.name ?? 'Unknown Activity'}</TableCell>
                                            <TableCell>
                                                {reg.participationDate ? format(typeof reg.participationDate === 'string' ? new Date(reg.participationDate) : new Date(reg.participationDate.seconds * 1000), 'PPP') : 'N/A'}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={reg.status === 'completed' ? 'default' : 'secondary'} className={reg.status === 'completed' ? "bg-green-600/20 text-green-700" : ""}>
                                                    {reg.status || 'registered'}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">
                                        No registered users found{filterMonth !== 'all' ? ' in the selected month' : ''}.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
