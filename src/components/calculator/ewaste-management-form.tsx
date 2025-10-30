'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { HardDrive, Save, Calendar as CalendarIcon } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { carbonFactors } from '@/lib/data';
import { useAuth, useFirestore } from '@/firebase';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';

export default function EwasteManagementForm() {
  const [eWaste, setEWaste] = useState(5);
  const [deviceType, setDeviceType] = useState('mobile');
  const [safelyDisposed, setSafelyDisposed] = useState(true);
  const [activityDate, setActivityDate] = useState<Date>();
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  const co2Savings = useMemo(() => {
    if (!safelyDisposed) return 0;
    const factor = carbonFactors.eWasteRecycled[deviceType as keyof typeof carbonFactors.eWasteRecycled] || 0;
    return eWaste * factor;
  }, [eWaste, deviceType, safelyDisposed]);

  const selectedFactor = useMemo(() => {
    return carbonFactors.eWasteRecycled[deviceType as keyof typeof carbonFactors.eWasteRecycled] || 0;
  }, [deviceType]);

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
            activityType: 'E-Waste Management',
            wasteCollectedKg: eWaste,
            deviceType: deviceType,
            safelyDisposed: safelyDisposed,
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
          <CardTitle>E-Waste Collection Data</CardTitle>
          <CardDescription>Enter the amount of e-waste you recycled.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="ewaste" className="flex items-center text-base">
              <HardDrive className="mr-2 h-5 w-5 text-primary" />
              E-Waste Collected (kg)
            </Label>
            <Input
              id="ewaste"
              type="number"
              value={eWaste}
              onChange={(e) => setEWaste(Math.max(0, Number(e.target.value)))}
              placeholder="e.g., 5"
              className="text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="device-type" className="flex items-center text-base">
              Device Type
            </Label>
            <Select onValueChange={setDeviceType} defaultValue={deviceType}>
              <SelectTrigger id="device-type">
                <SelectValue placeholder="Select device type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mobile">Mobile</SelectItem>
                <SelectItem value="laptop">Laptop</SelectItem>
                <SelectItem value="battery">Battery</SelectItem>
                <SelectItem value="appliance">Appliance</SelectItem>
                <SelectItem value="mixed">Mixed Devices</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
            <div className="space-y-0.5">
                <Label>Recycled or Safely Disposed?</Label>
            </div>
            <Switch
                checked={safelyDisposed}
                onCheckedChange={setSafelyDisposed}
            />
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
            {safelyDisposed ? 
              `Recycling ${deviceType}s prevents hazardous materials from polluting the environment. Each kg saves ${selectedFactor} kg of CO₂.` :
              `CO₂ savings are only calculated for e-waste that is recycled or safely disposed.`
            }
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
