'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import TreePlantationForm from '@/components/calculator/tree-plantation-form';
import BeachCleaningForm from '@/components/calculator/beach-cleaning-form';
import WasteSegregationForm from '@/components/calculator/waste-segregation-form';
import EwasteManagementForm from '@/components/calculator/ewaste-management-form';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const activityComponents = {
  'tree-plantation': {
    title: 'Tree Plantation Calculator',
    description: 'Estimate CO₂ absorption from the number of trees planted.',
    component: <TreePlantationForm />,
  },
  'beach-cleaning': {
    title: 'Beach Cleaning Calculator',
    description: 'Estimate CO₂ saved from preventing waste decomposition and ocean pollution.',
    component: <BeachCleaningForm />,
  },
  'waste-segregation': {
    title: 'Waste Segregation Calculator',
    description: 'Estimate CO₂ saved by separating recyclable waste.',
    component: <WasteSegregationForm />,
  },
  'ewaste-management': {
    title: 'E-Waste Management Calculator',
    description: 'Estimate CO₂ saved by properly recycling or reusing electronic waste.',
    component: <EwasteManagementForm />,
  },
};

type ActivityKey = keyof typeof activityComponents;

export default function ActivityCalculatorPage() {
  const params = useParams();
  const activity = params.activity as ActivityKey;

  const selectedActivity = activityComponents[activity];

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8">
        <Button variant="ghost" asChild>
            <Link href="/calculator">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Calculator Selection
            </Link>
        </Button>
      </div>

      {selectedActivity ? (
        <>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
                    {selectedActivity.title}
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
                    {selectedActivity.description}
                </p>
            </div>
            {selectedActivity.component}
        </>
      ) : (
        <Card className="text-center p-8">
            <CardHeader>
                <CardTitle>Activity Not Found</CardTitle>
                <CardDescription>The calculator for this activity could not be found.</CardDescription>
            </CardHeader>
        </Card>
      )}
    </div>
  );
}
