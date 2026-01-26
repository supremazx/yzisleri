"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { UserMenu } from "./user-menu";
import { cn } from "@/lib/utils";
import {
  BrainCircuit,
  LayoutDashboard,
  Briefcase,
  Users,
  Building2,
  FileText,
  Settings,
  Shield,
} from "lucide-react";

interface AdminNavProps {
  user: User;
}

const navItems = [
  { href: "/admin", label: "Kontrol Paneli", icon: LayoutDashboard },
  { href: "/admin/users", label: "Kullanıcılar", icon: Users },
  { href: "/admin/companies", label: "Girişimler", icon: Building2 },
  { href: "/admin/jobs", label: "İşler", icon: Briefcase },
  { href: "/admin/applications", label: "Başvurular", icon: FileText },
  { href: "/admin/settings", label: "Ayarlar", icon: Settings },
];

export function AdminNav({ user }: AdminNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/admin" className="flex items-center gap-2.5">
            <BrainCircuit className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold tracking-tight">Yapayzekaisleri.dev | Bir takım işler...</span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-medium">
              <Shield className="h-3 w-3" />
              Yönetici
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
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
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Siteyi Gör
          </Link>
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}
