
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import VolunteerForm from '@/components/volunteer/volunteer-form';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CheckCircle, ArrowLeft } from 'lucide-react';

export default function VolunteerPage() {
  const router = useRouter();
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);

  const handleRegistrationSuccess = () => {
    setIsFormDialogOpen(false); // Close the form dialog
    setIsSuccessDialogOpen(true); // Open the success dialog
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
          Join Our Volunteer Community
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
          Become a part of a passionate community dedicated to making a real environmental difference. Your time and skills can help create a healthier planet.
        </p>
      </div>

      <div className="bg-secondary p-8 rounded-lg text-center shadow-inner">
        <h2 className="text-2xl font-semibold text-primary font-headline mb-4">Why Your Help Matters</h2>
        <p className="text-secondary-foreground/90 mb-6">
          Volunteering with EcoImpact is more than just giving time; it's about becoming an agent of change. Each tree planted, each beach cleaned, and each person educated contributes to a larger movement. You'll gain hands-on experience, connect with like-minded individuals, and see the tangible results of your efforts. Join us to build a sustainable future, one action at a time.
        </p>
        <Dialog open={isFormDialogOpen} onOpenChange={setIsFormDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg">Register as a Volunteer</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
              <DialogTitle>Volunteer Registration</DialogTitle>
              <DialogDescription>
                Fill out the form below to get started. We're excited to have you on board!
              </DialogDescription>
            </DialogHeader>
            <VolunteerForm onRegistrationSuccess={handleRegistrationSuccess} />
          </DialogContent>
        </Dialog>
      </div>

      <AlertDialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <AlertDialogTitle className="text-center">Registration Successful!</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Welcome to the EcoImpact family! We've received your registration and are thrilled to have you with us. We'll be in touch soon.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsSuccessDialogOpen(false)}>
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
