"use client";

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserButton } from '@clerk/nextjs';
import React from 'react';

const AppHeader = () => {
  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-[#09090b]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50 flex-shrink-0 relative">
      <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <SidebarTrigger className="text-white/50 hover:text-white transition-colors hover:bg-white/5 rounded-lg p-2 flex items-center justify-center cursor-pointer" />
      <div className="flex items-center gap-4">
        <UserButton
          appearance={{
            elements: {
              avatarBox: "w-9 h-9 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all",
              userButtonPopoverCard: "bg-[#09090b] border border-white/10 shadow-2xl",
              userPreviewMainIdentifier: "text-white/90 font-medium",
              userPreviewSecondaryIdentifier: "text-white/50",
            },
          }}
        />
      </div>
    </header>
  );
};

export default AppHeader;
