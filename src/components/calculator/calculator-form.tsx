"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { carbonFactors } from '@/lib/data';
import { Leaf, Recycle, Zap, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CalculatorForm() {
  const [waste, setWaste] = useState(10);
  const [trees, setTrees] = useState(5);
  const [electricity, setElectricity] = useState(20);

  const { toast } = useToast();

  const co2Savings = useMemo(() => {
    const wasteSavings = waste * carbonFactors.wasteRecycled;
    const treeSavings = trees * carbonFactors.treePlanted;
    const electricitySavings = electricity * carbonFactors.electricitySaved;
    return {
      waste: wasteSavings,
      trees: treeSavings,
      electricity: electricitySavings,
      total: wasteSavings + treeSavings + electricitySavings,
    };
  }, [waste, trees, electricity]);

  const chartData = [
    { name: 'Waste Recycled', co2Saved: co2Savings.waste.toFixed(2), fill: 'var(--color-chart-1)' },
    { name: 'Trees Planted', co2Saved: co2Savings.trees.toFixed(2), fill: 'var(--color-chart-2)' },
    { name: 'Electricity Saved', co2Saved: co2Savings.electricity.toFixed(2), fill: 'var(--color-chart-3)' },
  ];
  
  const handleSave = () => {
    toast({
        title: "Results Saved!",
        description: `Your carbon saving of ${co2Savings.total.toFixed(2)} kg has been saved to your profile.`,
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Input Your Activity Data</CardTitle>
          <CardDescription>Use the sliders or input fields to enter your data.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-3">
            <Label htmlFor="waste" className="flex items-center"><Recycle className="mr-2 h-5 w-5 text-primary" />Waste Collected (kg)</Label>
            <div className="flex items-center gap-4">
              <Slider
                id="waste"
                min={0}
                max={100}
                step={1}
                value={[waste]}
                onValueChange={(value) => setWaste(value[0])}
              />
              <Input
                type="number"
                className="w-24"
                value={waste}
                onChange={(e) => setWaste(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label htmlFor="trees" className="flex items-center"><Leaf className="mr-2 h-5 w-5 text-primary" />Trees Planted</Label>
            <div className="flex items-center gap-4">
              <Slider
                id="trees"
                min={0}
                max={50}
                step={1}
                value={[trees]}
                onValueChange={(value) => setTrees(value[0])}
              />
              <Input
                type="number"
                className="w-24"
                value={trees}
                onChange={(e) => setTrees(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label htmlFor="electricity" className="flex items-center"><Zap className="mr-2 h-5 w-5 text-primary" />Electricity Saved (kWh)</Label>
            <div className="flex items-center gap-4">
              <Slider
                id="electricity"
                min={0}
                max={200}
                step={5}
                value={[electricity]}
                onValueChange={(value) => setElectricity(Number(e.target.value))}
              />
              <Input
                type="number"
                className="w-24"
                value={electricity}
                onChange={(e) => setElectricity(Number(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg flex flex-col">
        <CardHeader>
          <CardTitle>Your Impact</CardTitle>
          <CardDescription>Visual representation of your CO₂ savings.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col justify-center items-center space-y-4">
          <div className="text-center">
            <p className="text-muted-foreground">Total CO₂ Saved</p>
            <p className="text-5xl font-bold text-primary">{co2Savings.total.toFixed(2)} kg</p>
          </div>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" stroke="hsl(var(--foreground))" tickLine={false} axisLine={false} width={120} />
                <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                <Bar dataKey="co2Saved" name="CO₂ Saved (kg)" barSize={20} radius={[4, 4, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
        <CardFooter>
            <Button className="w-full" onClick={handleSave}>
                <Save className="mr-2 h-4 w-4"/>
                Save Results to Profile
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
