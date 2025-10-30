'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Save } from 'lucide-react';
import { carbonFactors } from '@/lib/data';

export default function BeachCleaningForm() {
  const [waste, setWaste] = useState(20);
  const { toast } = useToast();

  const co2Savings = useMemo(() => {
    return waste * carbonFactors.wasteRecycled; // Assuming beach waste is similar to general recycled waste for this calc
  }, [waste]);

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
          <CardDescription>Enter the amount of waste you collected.</CardDescription>
        </CardHeader>
        <CardContent>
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
