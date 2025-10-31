'use client';

import { FirebaseClientProvider } from '@/firebase';
import { Toaster } from '@/components/ui/toaster';
import Chatbot from '@/components/chatbot/chatbot';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      {children}
      <Chatbot />
      <Toaster />
    </FirebaseClientProvider>
  );
}
