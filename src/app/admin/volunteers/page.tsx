
'use client';

import * as React from "react";
import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc, deleteDoc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { allVolunteerSignups, july2025Signups, august2025Signups, september2025Signups, october2025Signups } from "@/lib/mock-volunteer-signups";
import { Separator } from "@/components/ui/separator";

type Volunteer = {
    id: string;
    name: string;
    email: string;
    phone: string;
    city: string;
    interests: string[];
    joinedDate?: {
        seconds: number;
        nanoseconds: number;
    };
};

type VolunteerSignup = {
    fullName: string;
    email: string;
    phoneNumber: string;
    city: string;
    areasOfInterest: string;
    joinDate: string;
    status: 'Active' | 'Pending';
};

const signupDataByMonth = [
    { month: "July 2025", data: july2025Signups },
    { month: "August 2025", data: august2025Signups },
    { month: "September 2025", data: september2025Signups },
    { month: "October 2025", data: october2025Signups },
];


export default function AdminVolunteersPage() {
    const firestore = useFirestore();
    const { toast } = useToast();
    
    const volunteersQuery = useMemoFirebase(() => collection(firestore, 'volunteers'), [firestore]);
    const { data: volunteers, isLoading } = useCollection<Volunteer>(volunteersQuery);

    const [lastUpdated, setLastUpdated] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setLastUpdated(new Date());
        }, 60000); // Update every minute
        return () => clearInterval(timer);
    }, []);

    const chartData = useMemo(() => {
        const counts = allVolunteerSignups.reduce((acc, signup) => {
            const month = new Date(signup.joinDate).toLocaleString('default', { month: 'long', year: 'numeric' });
            acc[month] = (acc[month] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const monthOrder = ["July 2025", "August 2025", "September 2025", "October 2025"];
        return monthOrder.map(month => ({
            month: month.split(' ')[0],
            signups: counts[month] || 0,
        }));
    }, []);


    const handleDelete = (volunteerId: string) => {
        if (!firestore) return;
        const docRef = doc(firestore, "volunteers", volunteerId);

        deleteDoc(docRef)
            .then(() => {
                toast({
                    title: "Volunteer Removed",
                    description: "The volunteer has been successfully removed from the database.",
                });
            })
            .catch((serverError) => {
                const permissionError = new FirestorePermissionError({
                    path: docRef.path,
                    operation: 'delete',
                });
                errorEmitter.emit('permission-error', permissionError);
            });
    };


  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-3xl font-bold font-headline">Manage Volunteers</h1>
            <p className="text-muted-foreground">View or remove volunteer profiles.</p>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Registered Volunteer Profiles</CardTitle>
          <CardDescription>A list of all registered volunteers in the main 'volunteers' collection.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Joined Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-8 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-48" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : volunteers && volunteers.length > 0 ? (
                volunteers.map(volunteer => (
                    <TableRow key={volunteer.id}>
                        <TableCell className="font-medium flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://picsum.photos/seed/${volunteer.name.split(' ')[0]}/100/100`} alt={volunteer.name} />
                            <AvatarFallback>{volunteer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            {volunteer.name}
                        </TableCell>
                        <TableCell>{volunteer.email}</TableCell>
                        <TableCell>{volunteer.phone}</TableCell>
                        <TableCell>{volunteer.city}</TableCell>
                        <TableCell>{volunteer.joinedDate ? new Date(volunteer.joinedDate.seconds * 1000).toLocaleDateString() : 'N/A'}</TableCell>
                        <TableCell className="text-right">
                            <AlertDialog>
                                <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <AlertDialogTrigger asChild>
                                        <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Remove
                                        </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                </DropdownMenuContent>
                                </DropdownMenu>
                                 <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the volunteer's record from the database.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={() => handleDelete(volunteer.id)}
                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                        Yes, remove
                                    </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </TableCell>
                    </TableRow>
                ))
              ) : (
                <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">No volunteers found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-headline">Volunteer Statistics and Database</h2>
        <Card>
            <CardHeader>
                <CardTitle>Volunteer Signup Database</CardTitle>
                <CardDescription>Detailed records of volunteer signups from the last four months.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Full Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Phone Number</TableHead>
                            <TableHead>City</TableHead>
                            <TableHead>Areas of Interest</TableHead>
                            <TableHead>Join Date</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {signupDataByMonth.slice().reverse().map(({ month, data }) => (
                            <React.Fragment key={month}>
                                <TableRow>
                                    <TableCell colSpan={7} className="py-2 px-2 bg-secondary font-semibold text-secondary-foreground">
                                        {month}
                                    </TableCell>
                                </TableRow>
                                {data.map((signup) => (
                                    <TableRow key={signup.email}>
                                        <TableCell>{signup.fullName}</TableCell>
                                        <TableCell>{signup.email}</TableCell>
                                        <TableCell>{signup.phoneNumber}</TableCell>
                                        <TableCell>{signup.city}</TableCell>
                                        <TableCell>{signup.areasOfInterest}</TableCell>
                                        <TableCell>{signup.joinDate}</TableCell>
                                        <TableCell>{signup.status}</TableCell>
                                    </TableRow>
                                ))}
                            </React.Fragment>
                        ))}
                    </TableBody>
                 </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Volunteer Signups (Last 4 Months)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="signups" name="Signups" fill="hsl(var(--primary))" />
                    </BarChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground text-center">
                    Last Updated: {lastUpdated.toLocaleString()}
                </p>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}

    

    
