
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2, XCircle, Save } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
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
import { useState } from "react";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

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

export default function AdminVolunteersPage() {
    const firestore = useFirestore();
    const { toast } = useToast();
    
    const volunteersQuery = useMemoFirebase(() => collection(firestore, 'volunteers'), [firestore]);
    const { data: volunteers, isLoading } = useCollection<Volunteer>(volunteersQuery);

    const [editingVolunteerId, setEditingVolunteerId] = useState<string | null>(null);
    const [editFormData, setEditFormData] = useState<Partial<Volunteer>>({});
    const [isSaving, setIsSaving] = useState(false);

    const handleEditClick = (volunteer: Volunteer) => {
        setEditingVolunteerId(volunteer.id);
        setEditFormData(volunteer);
    };

    const handleCancelEdit = () => {
        setEditingVolunteerId(null);
        setEditFormData({});
    };

    const handleUpdate = () => {
        if (!editingVolunteerId || !firestore) return;

        setIsSaving(true);
        const { id, joinedDate, ...updateData } = editFormData;
        const volunteerRef = doc(firestore, "volunteers", editingVolunteerId);

        updateDoc(volunteerRef, updateData)
            .then(() => {
                toast({
                    title: "Volunteer Updated",
                    description: "The volunteer's information has been successfully updated.",
                });
                handleCancelEdit(); // Exit editing mode
            })
            .catch((serverError) => {
                toast({
                    variant: "destructive",
                    title: "Update Failed",
                    description: "Could not update volunteer information.",
                });
                const permissionError = new FirestorePermissionError({
                    path: volunteerRef.path,
                    operation: 'update',
                    requestResourceData: updateData,
                });
                errorEmitter.emit('permission-error', permissionError);
            })
            .finally(() => {
                setIsSaving(false);
            });
    };
    
    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setEditFormData(prev => ({...prev, [name]: value}));
    };

    const handleDelete = async (volunteerId: string) => {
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
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold font-headline">Manage Volunteers</h1>
            <p className="text-muted-foreground">View, edit, or remove volunteer profiles.</p>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Volunteer List</CardTitle>
          <CardDescription>A list of all registered volunteers.</CardDescription>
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
                    {editingVolunteerId === volunteer.id ? (
                        <>
                            <TableCell className="font-medium flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                <AvatarImage src={`https://picsum.photos/seed/${volunteer.name.split(' ')[0]}/100/100`} alt={volunteer.name} />
                                <AvatarFallback>{volunteer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <Input name="name" value={editFormData.name} onChange={handleFormChange} className="h-8"/>
                            </TableCell>
                            <TableCell><Input name="email" value={editFormData.email} onChange={handleFormChange} className="h-8"/></TableCell>
                            <TableCell><Input name="phone" value={editFormData.phone} onChange={handleFormChange} className="h-8"/></TableCell>
                            <TableCell><Input name="city" value={editFormData.city} onChange={handleFormChange} className="h-8"/></TableCell>
                            <TableCell>{volunteer.joinedDate ? new Date(volunteer.joinedDate.seconds * 1000).toLocaleDateString() : 'N/A'}</TableCell>
                            <TableCell className="text-right space-x-2">
                                <Button size="sm" onClick={handleUpdate} disabled={isSaving}>
                                    <Save className="mr-2 h-4 w-4" />
                                    {isSaving ? 'Saving...' : 'Update'}
                                </Button>
                                <Button variant="ghost" size="icon" onClick={handleCancelEdit}>
                                    <XCircle className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </>
                    ) : (
                        <>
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
                                        <DropdownMenuItem onClick={() => handleEditClick(volunteer)}>
                                            <Edit className="mr-2 h-4 w-4"/>
                                            Edit Profile
                                        </DropdownMenuItem>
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
                        </>
                    )}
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
    </div>
  );
}
