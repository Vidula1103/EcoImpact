"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Award, BarChart, BookOpenText, User } from "lucide-react";

const profileNavItems = [
    { href: "/profile", label: "Profile", icon: User },
    { href: "/profile/history", label: "Activity History", icon: BookOpenText },
    { href: "/profile/certificates", label: "My Certificates", icon: Award },
    { href: "/profile/summary", label: "Carbon Summary", icon: BarChart },
];

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="container mx-auto py-12">
            <div className="grid md:grid-cols-[250px_1fr] gap-10">
                <aside>
                    <Card className="p-4">
                        <nav className="flex flex-col gap-1">
                            {profileNavItems.map((item) => (
                                <Button
                                    key={item.href}
                                    variant={pathname === item.href ? "secondary" : "ghost"}
                                    className="justify-start"
                                    asChild
                                >
                                    <Link href={item.href}>
                                        <item.icon className="mr-2 h-4 w-4" />
                                        {item.label}
                                    </Link>
                                </Button>
                            ))}
                        </nav>
                    </Card>
                </aside>
                <main>
                    {children}
                </main>
            </div>
        </div>
    );
}
