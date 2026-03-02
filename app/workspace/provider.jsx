"use client";

import React from 'react';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from './_components/AppSidebar';
import AppHeader from './_components/AppHeader';

const WorkspaceProvider = ({ children }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#09090b] flex flex-col h-screen w-full overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto px-4 py-6 md:p-8 relative z-0">
          <div className="max-w-[1600px] mx-auto space-y-8 w-full">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default WorkspaceProvider;
