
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

type User = {
    id: string;
    name: string;
    email: string;
    joinDate?: { seconds: number };
    role: 'user' | 'volunteer' | 'admin';
}

export default function UsersDatabase() {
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

    const usersQuery = useMemoFirebase(() => {
        if (!isAdmin) return null;
        return collection(firestore, 'admin_databases_users');
    }, [firestore, isAdmin]);

    const { data: users, isLoading: areUsersLoading } = useCollection<User>(usersQuery as any);

    const isLoading = isUserLoading || isAdminRoleLoading || areUsersLoading;

    const filteredUsers = useMemo(() => {
        if (!users) return [];
        return users.filter(user => {
            const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  user.email.toLowerCase().includes(searchTerm.toLowerCase());
            
            const registrationDate = user.joinDate ? new Date(user.joinDate.seconds * 1000) : null;
            const matchesMonth = filterMonth === 'All' || (registrationDate && registrationDate.toLocaleString('default', { month: 'long' }) === filterMonth);

            return matchesSearch && matchesMonth;
        });
    }, [users, searchTerm, filterMonth]);
    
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
                                <TableHead>Registration Date</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map(user => (
                                    <TableRow key={user.id}>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.joinDate ? format(new Date(user.joinDate.seconds * 1000), 'PPP') : 'N/A'}</TableCell>
                                        <TableCell>{user.role || 'user'}</TableCell>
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
                                    <TableCell colSpan={5} className="text-center">No users found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </>
            )}
        </CardContent>
    );
}
