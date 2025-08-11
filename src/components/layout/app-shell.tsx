
"use client";

import * as React from "react";
import Link from "next/link";
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import { Header } from "./header";
import { Home, FileText, Settings, AreaChart } from "lucide-react";
import { ChatBuilderLogo } from "@/components/icons";
import { useLanguage } from "@/hooks/use-language";
import { usePathname } from 'next/navigation'


export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const pathname = usePathname()

  const menuItems = [
    { href: "/dashboard", icon: <Home />, label: t('sidebar.dashboard') },
    { href: "/dashboard/collaboration-summary", icon: <AreaChart />, label: t('sidebar.ai_development_overview') },
  ]

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
             <ChatBuilderLogo className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">{t("landing.header.title")}</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
               <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton tooltip={item.label} isActive={pathname === item.href}>
                    {item.icon}
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4">
           <SidebarGroup>
              <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
                <span className="text-xs text-muted-foreground">{t('sidebar.build_info')}</span>
              </SidebarGroupLabel>
           </SidebarGroup>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <Header />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}

    
