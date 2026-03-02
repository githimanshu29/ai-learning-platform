"use client";

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserButton } from '@clerk/nextjs';
import React from 'react';
import Image from 'next/image';
import logo from '../../../public/logo.svg';

const AppHeader2 = ({ hideSidebar = false }) => {
  return (
    <header className='sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800'>
      <div className='py-4 px-6 flex justify-between items-center max-w-7xl mx-auto'>
        <div className='flex items-center gap-4'>
          {!hideSidebar && <SidebarTrigger className="text-gray-400 hover:text-white transition-colors" />}
          <Image src={logo} alt='Course AI Logo' width={120} height={32} priority />
        </div>
        <UserButton 
          appearance={{
            elements: {
              avatarBox: "w-10 h-10 rounded-full border-2 border-slate-700 hover:border-indigo-500 transition-colors"
            }
          }}
        />
      </div>
    </header>
  );
};

export default AppHeader2;
