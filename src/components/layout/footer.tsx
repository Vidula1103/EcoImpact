import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Logo from './logo';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-secondary-foreground/80">
              Dedicated to creating a sustainable future through community action and environmental education.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-secondary-foreground">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/activities" className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground">Activities</Link></li>
              <li><Link href="/volunteer" className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground">Volunteer</Link></li>
              <li><Link href="/calculator" className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground">Calculator</Link></li>
              <li><Link href="/admin/dashboard" className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground">Admin</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-secondary-foreground">Contact Us</h3>
            <div className="mt-4 space-y-2 text-sm text-secondary-foreground/80">
              <p>123 Green Way, Bandra West, Mumbai, Maharashtra 400050</p>
              <p>Email: <a href="mailto:contact@ecoimpact.org" className="hover:text-secondary-foreground">contact@ecoimpact.org</a></p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-secondary-foreground">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5 text-secondary-foreground/80" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5 text-secondary-foreground/80" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5 text-secondary-foreground/80" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5 text-secondary-foreground/80" /></a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} EcoImpact. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
