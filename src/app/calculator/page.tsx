
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Trash2, Recycle, HardDrive, ArrowLeft } from 'lucide-react';

const activityCalculators = [
  {
    href: '/calculator/tree-plantation',
    title: 'Tree Plantation',
    description: 'Estimate CO₂ absorption from trees you\'ve planted.',
    icon: <Leaf className="h-10 w-10 text-primary" />,
  },
  {
    href: '/calculator/beach-cleaning',
    title: 'Beach Cleaning',
    description: 'Calculate the impact of waste removed from coastlines.',
    icon: <Trash2 className="h-10 w-10 text-primary" />,
  },
  {
    href: '/calculator/waste-segregation',
    title: 'Waste Segregation',
    description: 'Measure CO₂ saved by separating recyclable materials.',
    icon: <Recycle className="h-10 w-10 text-primary" />,
  },
  {
    href: '/calculator/ewaste-management',
    title: 'E-Waste Management',
    description: 'See the savings from responsibly recycling electronics.',
    icon: <HardDrive className="h-10 w-10 text-primary" />,
  },
];

export default function CalculatorPage() {
  const router = useRouter();

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
          Carbon Footprint Calculator
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
          Select an activity to estimate the positive impact you've made. Each calculation is tailored to the specific action, giving you a precise measure of your contribution.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {activityCalculators.map((activity) => (
          <Link href={activity.href} key={activity.href} className="group">
            <Card className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300 hover:border-primary/50">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-accent p-4 rounded-lg">{activity.icon}</div>
                <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">
                  {activity.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{activity.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
