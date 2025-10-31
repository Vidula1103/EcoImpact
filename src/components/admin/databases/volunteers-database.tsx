
'use client';

import * as React from 'react';
import { useMemo, useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Download, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { CardContent } from '@/components/ui/card';
import { format } from 'date-fns';

type Volunteer = {
    id: string;
    name: string;
    email: string;
    phone: string;
    city: string;
    joinedDate?: { seconds: number };
    totalActivities: number;
    carbonContribution: number;
};

export default function VolunteersDatabase() {
    const firestore = useFirestore();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterMonth, setFilterMonth] = useState('All');

    const volunteersQuery = useMemoFirebase(() => collection(firestore, 'volunteers'), [firestore]);
    const { data: volunteers, isLoading } = useCollection<Volunteer>(volunteersQuery);

     const filteredVolunteers = useMemo(() => {
        return (volunteers || []).filter(v => {
            const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  v.email.toLowerCase().includes(searchTerm.toLowerCase());
            
            const joinDate = v.joinedDate ? new Date(v.joinedDate.seconds * 1000) : null;
            const matchesMonth = filterMonth === 'All' || (joinDate && joinDate.toLocaleString('default', { month: 'long' }) === filterMonth);

            return matchesSearch && matchesMonth;
        });
    }, [volunteers, searchTerm, filterMonth]);

    return (
        <CardContent>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                <Input
                    placeholder="Search by name or email..."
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
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Joined Date</TableHead>
                        <TableHead>Activities</TableHead>
                        <TableHead>CO₂ Saved (kg)</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                     {isLoading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                            <TableRow key={i}>
                                <TableCell colSpan={8}><Skeleton className="h-8 w-full" /></TableCell>
                            </TableRow>
                        ))
                    ) : filteredVolunteers.length > 0 ? (
                        filteredVolunteers.map(v => (
                            <TableRow key={v.id}>
                                <TableCell>{v.name}</TableCell>
                                <TableCell>{v.email}</TableCell>
                                <TableCell>{v.phone}</TableCell>
                                <TableCell>{v.city}</TableCell>
                                <TableCell>{v.joinedDate ? format(new Date(v.joinedDate.seconds * 1000), 'PPP') : 'N/A'}</TableCell>
                                <TableCell>{v.totalActivities || 0}</TableCell>
                                <TableCell>{v.carbonContribution?.toFixed(2) || '0.00'}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem><Pencil className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Deactivate</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center">No volunteers found.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
    );
}
