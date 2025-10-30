import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Leaf, Recycle, Award } from 'lucide-react';
import ActivityCard from '@/components/activities/activity-card';
import { activities, impactStats, topVolunteers, getImageById } from '@/lib/data';
import Link from 'next/link';

export default function Home() {
  const upcomingActivities = activities.filter(a => a.type === 'upcoming').slice(0, 3);
  const heroImage = getImageById('hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh] w-full">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight drop-shadow-lg font-headline">
              Driving Environmental Change, Together.
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90 drop-shadow-md">
              EcoImpact is a community-driven NGO dedicated to creating a sustainable future through direct action and education.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/activities">
                  Explore Activities <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="bg-secondary/80 hover:bg-secondary text-secondary-foreground">
                <Link href="/volunteer">
                  Become a Volunteer
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Our Mission Section */}
        <section id="overview" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-primary">Our Mission</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
                To inspire and empower communities to take meaningful action for environmental protection. We focus on local initiatives with a global impact, from reforestation to waste reduction, creating a cleaner, healthier planet for generations to come.
              </p>
            </div>
          </div>
        </section>

        {/* Upcoming Activities Section */}
        <section id="activities" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Ongoing & Upcoming Activities</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground/80">
                Get involved! Here are some of our upcoming events.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingActivities.map(activity => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button asChild variant="link" className="text-lg text-primary">
                <Link href="/activities">
                  View All Activities <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section id="stats" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Our Collective Impact</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
                Every action counts. See what our community has achieved.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-accent rounded-full h-16 w-16 flex items-center justify-center">
                    <Recycle className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4 text-4xl font-bold">{impactStats.wasteCollected.toLocaleString()} kg</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Waste Collected & Recycled</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-accent rounded-full h-16 w-16 flex items-center justify-center">
                    <Leaf className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4 text-4xl font-bold">{impactStats.carbonSaved.toLocaleString()} kg</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Total Carbon Saved</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-accent rounded-full h-16 w-16 flex items-center justify-center">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4 text-2xl font-bold">Top Volunteers</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    {topVolunteers.map(v => <li key={v.name}>{v.name}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
