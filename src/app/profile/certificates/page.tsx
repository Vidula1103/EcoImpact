import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { activities } from "@/lib/data";
import { Download, Award } from "lucide-react";

export default function CertificatesPage() {
    const earnedCertificates = activities.filter(a => a.type === 'past').slice(0, 3); // Mock data

    return (
        <Card>
            <CardHeader>
                <CardTitle>My Certificates</CardTitle>
                <CardDescription>Download your certificates for completed activities.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {earnedCertificates.length > 0 ? (
                    earnedCertificates.map(activity => (
                        <div key={activity.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center mb-2 sm:mb-0">
                                <Award className="h-8 w-8 text-primary mr-4" />
                                <div>
                                    <h3 className="font-semibold">Certificate of Completion</h3>
                                    <p className="text-sm text-muted-foreground">For: {activity.name} on {new Date(activity.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <Button variant="outline">
                                <Download className="mr-2 h-4 w-4" />
                                Download PDF
                            </Button>
                        </div>
                    ))
                ) : (
                     <p className="text-center text-muted-foreground">No certificates earned yet. Complete an activity to get your first one!</p>
                )}
            </CardContent>
        </Card>
    );
}
