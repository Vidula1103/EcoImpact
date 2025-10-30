'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Leaf, Save, Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { carbonFactors } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useAuth, useFirestore } from '@/firebase';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';


export default function TreePlantationForm() {
  const [trees, setTrees] = useState(10);
  const [location, setLocation] = useState('Greenfield Park');
  const [yearPlanted, setYearPlanted] = useState<Date>();
  const [treeSpecies, setTreeSpecies] = useState('mixed');
  const [isSaving, setIsSaving] = useState(false);

  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  const co2Savings = useMemo(() => {
    const factor = carbonFactors.treePlanted[treeSpecies as keyof typeof carbonFactors.treePlanted] || carbonFactors.treePlanted.mixed;
    return trees * factor;
  }, [trees, treeSpecies]);
  
  const selectedFactor = useMemo(() => {
    return carbonFactors.treePlanted[treeSpecies as keyof typeof carbonFactors.treePlanted] || carbonFactors.treePlanted.mixed;
  }, [treeSpecies]);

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
            activityType: 'Tree Plantation',
            treesPlanted: trees,
            treeSpecies,
            location,
            activityDate: yearPlanted ? yearPlanted.toISOString() : new Date().toISOString(),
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
          <CardTitle>Tree Plantation Data</CardTitle>
          <CardDescription>Enter the details of your tree planting activity.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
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
          <div className="space-y-2">
            <Label htmlFor="tree-species" className="flex items-center text-base">
              Tree Species Type
            </Label>
             <Select onValueChange={setTreeSpecies} defaultValue={treeSpecies}>
              <SelectTrigger id="tree-species">
                <SelectValue placeholder="Select species" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mixed">Mixed Species</SelectItem>
                <SelectItem value="neem">Neem</SelectItem>
                <SelectItem value="banyan">Banyan</SelectItem>
                <SelectItem value="mango">Mango</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="space-y-2">
            <Label htmlFor="year-planted" className="flex items-center text-base">
                <CalendarIcon className="mr-2 h-5 w-5 text-primary" />
                Year Planted
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !yearPlanted && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {yearPlanted ? format(yearPlanted, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={yearPlanted}
                  onSelect={setYearPlanted}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
           <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center text-base">
                <MapPin className="mr-2 h-5 w-5 text-primary" />
                Location
            </Label>
            <Input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Greenfield Park"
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
            Each {treeSpecies.charAt(0).toUpperCase() + treeSpecies.slice(1)} tree absorbs approximately {selectedFactor} kg of CO₂ per year. Your contribution is making a long-term impact!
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
