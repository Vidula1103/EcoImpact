
'use client';

import * as React from 'react';
import { useMemo, useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, useUser, useDoc } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Download, MoreHorizontal, Pencil, ShieldCheck, Trash2 } from 'lucide-react';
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
    joinDate?: { seconds: number };
    totalActivities: number;
    carbonContribution: number;
};

export default function VolunteersDatabase() {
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

    const volunteersQuery = useMemoFirebase(() => {
        if (!isAdmin) return null;
        return collection(firestore, 'admin_databases_volunteers');
    }, [firestore, isAdmin]);
    
    const { data: volunteers, isLoading: areVolunteersLoading } = useCollection<Volunteer>(volunteersQuery as any);

    const isLoading = isUserLoading || isAdminRoleLoading || areVolunteersLoading;

     const filteredVolunteers = useMemo(() => {
        if (!volunteers) return [];
        return volunteers.filter(v => {
            const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  v.email.toLowerCase().includes(searchTerm.toLowerCase());
            
            const joinDate = v.joinDate ? new Date(v.joinDate.seconds * 1000) : null;
            const matchesMonth = filterMonth === 'All' || (joinDate && joinDate.toLocaleString('default', { month: 'long' }) === filterMonth);

            return matchesSearch && matchesMonth;
        });
    }, [volunteers, searchTerm, filterMonth]);
    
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
                        {filteredVolunteers.length > 0 ? (
                            filteredVolunteers.map(v => (
                                <TableRow key={v.id}>
                                    <TableCell>{v.name}</TableCell>
                                    <TableCell>{v.email}</TableCell>
                                    <TableCell>{v.phone}</TableCell>
                                    <TableCell>{v.city}</TableCell>
                                    <TableCell>{v.joinDate ? format(new Date(v.joinDate.seconds * 1000), 'PPP') : 'N/A'}</TableCell>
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
            </>
            )}
        </CardContent>
    );
}
