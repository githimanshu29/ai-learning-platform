"use client";

import Image from 'next/image';
import logo from "../../../public/logo.svg";
import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Book,
  Compass,
  LayoutDashboard,
  PencilRulerIcon,
  UserCheck2Icon,
  WalletCards,
  Plus,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import AddNewCourseDialog from "./AddNewCourseDialog";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/workspace" },
  { title: "My Learning", icon: Book, path: "/workspace/my-courses" },
  { title: "Explore", icon: Compass, path: "/workspace/explore" },
  { title: "AI Tools", icon: PencilRulerIcon, path: "/workspace/ai-tools" },
  { title: "Billing", icon: WalletCards, path: "/workspace/billing" },
  { title: "Profile", icon: UserCheck2Icon, path: "/workspace/profile" },
];

const AppSidebar = () => {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-slate-800 bg-slate-950">
      <SidebarHeader className="h-16 border-b border-slate-800 flex items-center px-6 bg-slate-950">
        <Link href="/workspace">
          <Image src={logo} alt="Course AI" width={120} height={32} priority />
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 bg-slate-950">
        <SidebarGroup className="mb-4">
          <AddNewCourseDialog>
            <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg h-10">
              <Plus className="w-4 h-4 mr-2" />
              Create Course
            </Button>
          </AddNewCourseDialog>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton asChild>
                      <Link
                        href={item.path}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-indigo-600 text-white"
                            : "text-gray-400 hover:text-white hover:bg-slate-800"
                        }`}
                      >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-slate-800 bg-slate-950">
        <p className="text-xs text-gray-500 text-center">© 2024 Course AI</p>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
