'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Save, Users, Calendar as CalendarIcon } from 'lucide-react';
import { carbonFactors } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function BeachCleaningForm() {
  const [waste, setWaste] = useState(20);
  const [wasteType, setWasteType] = useState('plastic');
  const [volunteers, setVolunteers] = useState(5);
  const [activityDate, setActivityDate] = useState<Date>();
  const { toast } = useToast();

  const co2Savings = useMemo(() => {
    // Different factors could be applied here based on wasteType
    const factor = wasteType === 'plastic' ? 1.5 : 1.2;
    return waste * factor;
  }, [waste, wasteType]);

  const handleSave = () => {
    toast({
      title: 'Results Saved!',
      description: `Your carbon saving of ${co2Savings.toFixed(2)} kg has been saved to your profile.`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Beach Cleaning Data</CardTitle>
          <CardDescription>Enter the details of your cleaning activity.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="waste" className="flex items-center text-base">
              <Trash2 className="mr-2 h-5 w-5 text-primary" />
              Total Waste Collected (kg)
            </Label>
            <Input
              id="waste"
              type="number"
              value={waste}
              onChange={(e) => setWaste(Math.max(0, Number(e.target.value)))}
              placeholder="e.g., 20"
              className="text-lg"
            />
          </div>
           <div className="space-y-2">
            <Label htmlFor="waste-type" className="flex items-center text-base">
              Type of Waste
            </Label>
             <Select onValueChange={setWasteType} defaultValue={wasteType}>
              <SelectTrigger id="waste-type">
                <SelectValue placeholder="Select waste type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plastic">Plastic</SelectItem>
                <SelectItem value="metal">Metal</SelectItem>
                <SelectItem value="glass">Glass</SelectItem>
                <SelectItem value="organic">Organic</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="volunteers" className="flex items-center text-base">
                <Users className="mr-2 h-5 w-5 text-primary" />
                Number of Volunteers
            </Label>
            <Input
              id="volunteers"
              type="number"
              value={volunteers}
              onChange={(e) => setVolunteers(Math.max(1, Number(e.target.value)))}
              placeholder="e.g., 5"
              className="text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="activity-date" className="flex items-center text-base">
                <CalendarIcon className="mr-2 h-5 w-5 text-primary" />
                Date of Activity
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
            By removing and ensuring proper disposal of {waste} kg of waste, you've prevented harmful emissions.
          </p>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Results to Profile
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
