
'use client';

import * as React from 'react';
import { useMemo, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Download, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { activities as staticActivities } from '@/lib/data';
import { CardContent } from '@/components/ui/card';
import { format } from 'date-fns';

type Activity = (typeof staticActivities)[0];

export default function ActivitiesDatabase() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterMonth, setFilterMonth] = useState('All');
    const [isLoading, setIsLoading] = useState(false); // Placeholder for loading state

    const filteredActivities = useMemo(() => {
        return staticActivities.filter(activity => {
            const matchesSearch = activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  activity.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  activity.leader.name.toLowerCase().includes(searchTerm.toLowerCase());
            
            const activityDate = new Date(activity.date);
            const matchesMonth = filterMonth === 'All' || activityDate.toLocaleString('default', { month: 'long' }) === filterMonth;

            return matchesSearch && matchesMonth;
        });
    }, [searchTerm, filterMonth]);

    return (
        <CardContent>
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
                     {isLoading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                            <TableRow key={i}>
                                <TableCell colSpan={6}><Skeleton className="h-8 w-full" /></TableCell>
                            </TableRow>
                        ))
                    ) : filteredActivities.length > 0 ? (
                        filteredActivities.map(activity => (
                            <TableRow key={activity.id}>
                                <TableCell>{activity.name}</TableCell>
                                <TableCell>{format(new Date(activity.date), 'PPP')} at {activity.time}</TableCell>
                                <TableCell>{activity.location}</TableCell>
                                <TableCell>{activity.leader.name}</TableCell>
                                <TableCell>{Math.floor(Math.random() * 50) + 10}</TableCell>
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
        </CardContent>
    );
}

