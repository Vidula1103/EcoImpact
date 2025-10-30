'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Recycle, Save } from 'lucide-react';

// Using a simplified factor for all recyclables for this calculator
const RECYCLING_CO2_FACTOR = 1.6; // kg CO2 saved per kg recycled

export default function WasteSegregationForm() {
  const [totalWaste, setTotalWaste] = useState(50);
  const [recyclablePercent, setRecyclablePercent] = useState(60);
  const { toast } = useToast();

  const co2Savings = useMemo(() => {
    return (totalWaste * (recyclablePercent / 100) * RECYCLING_CO2_FACTOR);
  }, [totalWaste, recyclablePercent]);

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
          <Button className="w-full" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Results to Profile
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
