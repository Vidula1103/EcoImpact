import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { activities } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

export default function HistoryPage() {
    const userActivities = activities.filter(a => a.type === 'past').slice(0, 3); // Mock data

    return (
        <Card>
            <CardHeader>
                <CardTitle>Activity History</CardTitle>
                <CardDescription>A record of all the environmental activities you've participated in.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {userActivities.length > 0 ? (
                    userActivities.map(activity => (
                        <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <h3 className="font-semibold">{activity.name}</h3>
                                <div className="flex items-center text-sm text-muted-foreground mt-1">
                                    <Calendar className="mr-2 h-4 w-4" />
                                    <span>{new Date(activity.date).toLocaleDateString()}</span>
                                    <span className="mx-2">|</span>
                                    <MapPin className="mr-2 h-4 w-4" />
                                    <span>{activity.location}</span>
                                </div>
                            </div>
                            <Badge variant="secondary">Completed</Badge>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-muted-foreground">You haven't participated in any activities yet. <a href="/activities" className="text-primary underline">Join one today!</a></p>
                )}
            </CardContent>
        </Card>
    );
}
