"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { UserMenu } from "./user-menu";
import { cn } from "@/lib/utils";
import {
  BrainCircuit,
  LayoutDashboard,
  Briefcase,
  FileText,
  Bookmark,
  Settings,
  PlusCircle,
} from "lucide-react";

interface PanelNavProps {
  user: User;
}

const navItems = [
  { href: "/panel", label: "Genel Bakış", icon: LayoutDashboard },
  { href: "/panel/isler", label: "İşlerim", icon: Briefcase },
  { href: "/panel/applications", label: "Başvurular", icon: FileText },
  { href: "/panel/saved", label: "Kaydedilenler", icon: Bookmark },
  { href: "/panel/settings", label: "Ayarlar", icon: Settings },
];

export function PanelNav({ user }: PanelNavProps) {
  const pathname = usePathname();
  const isEmployer = user.user_metadata?.role === "employer";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <BrainCircuit className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold tracking-tight">Yapayzekaisleri.dev | Bir takım işler...</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {isEmployer && (
            <Button asChild size="sm">
              <Link href="/panel/isler/create">
                <PlusCircle className="h-4 w-4 mr-2" />
                İlan Ver
              </Link>
            </Button>
          )}
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}
