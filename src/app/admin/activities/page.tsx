import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { activities } from "@/lib/data";
import { PlusCircle, QrCode, Edit, Trash2, Users } from "lucide-react";
import Link from "next/link";

export default function AdminActivitiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold font-headline">Manage Activities</h1>
            <p className="text-muted-foreground">Add, edit, or delete environmental events.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Activity
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity List</CardTitle>
          <CardDescription>A list of all scheduled and past activities.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Registration Data</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map(activity => (
                <TableRow key={activity.id}>
                  <TableCell className="font-medium">{activity.name}</TableCell>
                  <TableCell>
                    <Badge variant={activity.type === 'upcoming' ? 'default' : 'secondary'} className={activity.type === 'upcoming' ? 'bg-green-600/20 text-green-700' : ''}>
                      {activity.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{activity.date}</TableCell>
                  <TableCell>{activity.location}</TableCell>
                  <TableCell>
                     <Button variant="outline" size="sm" asChild>
                       <Link href={`/admin/activities/${activity.id}/registrations`}>
                        <Users className="mr-2 h-4 w-4" />
                        View Users
                       </Link>
                    </Button>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" asChild>
                       <Link href={`/admin/activities/${activity.id}/qr`}>
                        <QrCode className="mr-2 h-4 w-4" />
                        QR Code
                       </Link>
                    </Button>
                     <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                    </Button>
                     <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
