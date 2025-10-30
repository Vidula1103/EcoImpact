'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Recycle, Save, Calendar as CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { carbonFactors } from '@/lib/data';
import { useAuth, useFirestore } from '@/firebase';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';

export default function WasteSegregationForm() {
  const [totalWaste, setTotalWaste] = useState(50);
  const [recyclablePercent, setRecyclablePercent] = useState(60);
  const [activityDate, setActivityDate] = useState<Date>();
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  const co2Savings = useMemo(() => {
    return (totalWaste * (recyclablePercent / 100) * carbonFactors.wasteRecycled);
  }, [totalWaste, recyclablePercent]);

  const handleSave = async () => {
    if (!auth.currentUser) {
        toast({
            variant: "destructive",
            title: "Not Logged In",
            description: "You need to be logged in to save your results.",
        });
        return;
    }
    setIsSaving(true);
    try {
        const footprintData = {
            userId: auth.currentUser.uid,
            activityType: 'Waste Segregation',
            wasteCollectedKg: totalWaste,
            recyclablePercent: recyclablePercent,
            activityDate: activityDate ? activityDate.toISOString() : new Date().toISOString(),
            calculatedCo2Reduction: co2Savings,
        };

        const footprintCollectionRef = collection(firestore, `users/${auth.currentUser.uid}/footprints`);
        await addDoc(footprintCollectionRef, footprintData);

        const userDocRef = doc(firestore, `users/${auth.currentUser.uid}`);
        await updateDoc(userDocRef, {
            carbonFootprintSaved: increment(co2Savings)
        });

        toast({
            title: 'Results Saved!',
            description: `Your carbon saving of ${co2Savings.toFixed(2)} kg has been saved to your profile.`,
        });
    } catch (error) {
        console.error("Error saving footprint:", error);
        toast({
            variant: "destructive",
            title: 'Save Failed',
            description: 'Could not save your results. Please try again.',
        });
    } finally {
        setIsSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Waste Segregation Data</CardTitle>
          <CardDescription>Enter your waste segregation details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="total-waste" className="flex items-center text-base">
              <Recycle className="mr-2 h-5 w-5 text-primary" />
              Total Waste Segregated (kg)
            </Label>
            <Input
              id="total-waste"
              type="number"
              value={totalWaste}
              onChange={(e) => setTotalWaste(Math.max(0, Number(e.target.value)))}
              placeholder="e.g., 50"
              className="text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="recyclable-percent" className="flex items-center text-base">
              % Recyclable Portion
            </Label>
            <Input
              id="recyclable-percent"
              type="number"
              value={recyclablePercent}
              onChange={(e) => setRecyclablePercent(Math.max(0, Math.min(100, Number(e.target.value))))}
              placeholder="e.g., 60"
              className="text-lg"
            />
            <p className="text-xs text-muted-foreground">Enter the estimated percentage of waste that was recyclable.</p>
          </div>
           <div className="space-y-2">
            <Label htmlFor="activity-date" className="flex items-center text-base">
                <CalendarIcon className="mr-2 h-5 w-5 text-primary" />
                Date
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !activityDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {activityDate ? format(activityDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={activityDate}
                  onSelect={setActivityDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg flex flex-col bg-secondary">
        <CardHeader>
          <CardTitle>Your Environmental Impact</CardTitle>
          <CardDescription>Based on your input.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col justify-center items-center text-center space-y-4">
          <p className="text-muted-foreground">Total CO₂ Saved</p>
          <p className="text-6xl font-bold text-primary">{co2Savings.toFixed(2)} kg</p>
          <p className="text-muted-foreground max-w-xs">
            Properly segregating waste for recycling significantly reduces landfill emissions and conserves resources.
          </p>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Saving...' : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Results to Profile
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
