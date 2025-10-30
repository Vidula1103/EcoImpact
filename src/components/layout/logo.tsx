import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="EcoImpact Home">
      <div className="bg-primary p-2 rounded-full">
        <Leaf className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground font-headline">
        EcoImpact
      </span>
    </Link>
  );
}
