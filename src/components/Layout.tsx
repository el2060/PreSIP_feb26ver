import React from 'react';
import { cn } from '../lib/utils';

export const Layout = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={cn('min-h-screen bg-niec-beige text-niec-text font-sans selection:bg-niec-green/50', className)}>
      <header className="sticky top-0 z-10 bg-niec-beige/80 backdrop-blur-md border-b border-niec-text/5">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-niec-accent flex items-center justify-center text-white font-bold text-sm">
              NP
            </div>
            <h1 className="font-bold text-lg tracking-tight">NIEC Practice Lab</h1>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        {children}
      </main>
    </div>
  );
};
