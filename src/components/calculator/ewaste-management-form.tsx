'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { HardDrive, Save } from 'lucide-react';

const EWASTE_CO2_FACTOR = 10; // kg CO2 saved per kg of e-waste recycled

export default function EwasteManagementForm() {
  const [eWaste, setEWaste] = useState(5);
  const { toast } = useToast();

  const co2Savings = useMemo(() => {
    return eWaste * EWASTE_CO2_FACTOR;
  }, [eWaste]);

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
          <CardTitle>E-Waste Collection Data</CardTitle>
          <CardDescription>Enter the amount of e-waste you recycled.</CardDescription>
        </CardHeader>
        <CardContent>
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
            Recycling e-waste prevents hazardous materials from polluting the environment and recovers valuable resources.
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
