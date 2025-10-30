import VolunteerForm from '@/components/volunteer/volunteer-form';

export default function VolunteerPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
          Join Our Volunteer Community
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
          Become a part of a passionate community dedicated to making a real environmental difference. Your time and skills can help create a healthier planet.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <VolunteerForm />
      </div>
    </div>
  );
}
