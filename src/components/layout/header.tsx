"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Logo from './logo';
import UserNav from './user-nav';
import { useUser } from '@/firebase';
import { Skeleton } from '../ui/skeleton';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/activities', label: 'Activities' },
  { href: '/calculator', label: 'Carbon Calculator' },
  { href: '/volunteer', label: 'Volunteer' },
];

const adminLink = { href: '/admin/dashboard', label: 'Admin' };


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isUserLoading } = useUser();

  const allNavLinks = user ? [...navLinks, adminLink] : navLinks;


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        {/* Mobile Nav */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="px-2 py-6">
              <div className="mb-6">
                <Logo />
              </div>
              <nav className="flex flex-col gap-4">
                {allNavLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          {/* Desktop Nav */}
          <div className="w-full flex-1 md:w-auto md:flex-none">
             <nav className="hidden items-center gap-6 text-sm md:flex">
                {allNavLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="font-medium text-foreground/60 transition-colors hover:text-foreground/80"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
          </div>

          <div className="flex items-center gap-2">
            {isUserLoading ? (
              <Skeleton className="h-10 w-10 rounded-full" />
            ) : user ? (
              <UserNav />
            ) : (
              <Button asChild>
                <Link href="/login">User Login</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

    