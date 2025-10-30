'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Leaf, Save } from 'lucide-react';
import { carbonFactors } from '@/lib/data';

export default function TreePlantationForm() {
  const [trees, setTrees] = useState(10);
  const { toast } = useToast();

  const co2Savings = useMemo(() => {
    return trees * carbonFactors.treePlanted;
  }, [trees]);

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
          <CardTitle>Tree Plantation Data</CardTitle>
          <CardDescription>Enter the number of trees you planted.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="trees" className="flex items-center text-base">
              <Leaf className="mr-2 h-5 w-5 text-primary" />
              Number of Trees Planted
            </Label>
            <Input
              id="trees"
              type="number"
              value={trees}
              onChange={(e) => setTrees(Math.max(0, Number(e.target.value)))}
              placeholder="e.g., 10"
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
          <p className="text-muted-foreground">Total CO₂ Saved Annually</p>
          <p className="text-6xl font-bold text-primary">{co2Savings.toFixed(2)} kg</p>
          <p className="text-muted-foreground max-w-xs">
            Each tree absorbs approximately {carbonFactors.treePlanted} kg of CO₂ per year. Your contribution is making a long-term impact!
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
