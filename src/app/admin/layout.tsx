"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import Logo from "@/components/layout/logo"
import { BarChart, ListTodo, Users, Home, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import UserNav from "@/components/layout/user-nav"
import { useEffect, useState } from "react"

const adminNavItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: BarChart },
  { href: "/admin/activities", label: "Activities", icon: ListTodo },
  { href: "/admin/volunteers", label: "Volunteers", icon: Users },
  { href: "/admin/analytics", label: "Analytics", icon: TrendingUp },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      const isAdminAuthenticated = sessionStorage.getItem('isAdminAuthenticated');
      if (!isAdminAuthenticated && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
    }
  }, [isClient, pathname, router]);

  // Render a loading state on the server and before the client-side check
  if (!isClient) {
     return (
        <div className="flex h-screen items-center justify-center">
            <p>Loading...</p>
        </div>
    )
  }

  // If on the login page, render it without the admin layout
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }
  
  // After client-side check, if not authenticated, show loading until redirect happens
  if (!sessionStorage.getItem('isAdminAuthenticated')) {
     return (
        <div className="flex h-screen items-center justify-center">
            <p>Redirecting to login...</p>
        </div>
    )
  }


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {adminNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-6">
            <div className="md:hidden">
                <SidebarTrigger />
            </div>
            <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
                <div className="ml-auto flex-1 sm:flex-initial">
                    <Button asChild variant="outline">
                        <Link href="/">
                            <Home className="mr-2 h-4 w-4"/>
                            Back to Site
                        </Link>
                    </Button>
                </div>
                <UserNav />
            </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
