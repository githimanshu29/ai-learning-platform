"use client";

import React from 'react';
import { useUser } from '@clerk/nextjs';

const WelcomeBanner = () => {
  const { user } = useUser();
  const firstName = user?.firstName || 'there';

  return (
    <div className="relative overflow-hidden bg-[#09090b] border border-white/5 rounded-3xl p-8 lg:p-10 mb-8 shadow-2xl">
      {/* Subtle modern glowing orbs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white/90 mb-3">
          Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{firstName}</span>!
        </h1>
        <p className="text-base sm:text-lg text-white/40 font-light max-w-xl leading-relaxed">
          Ready to dive back in? Create, explore, and master your next course with the power of artificial intelligence.
        </p>
      </div>
    </div>
  );
};

export default WelcomeBanner;
