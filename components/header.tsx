import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Briefcase, Building2, BookOpen, PlusCircle, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { UserMenu } from "./user-menu";
import { ModeToggle } from "@/components/ui/mode-toggle";

export async function Header() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2.5">
          <BrainCircuit className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold tracking-tight">Yapayzekaisleri.dev | Bir takım işler...</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/isler" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <Briefcase className="h-4 w-4" />
            YZ İşlerini Gör
          </Link>
          <Link href="/companies" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <Building2 className="h-4 w-4" />
            Türk YZ Girişimleri
          </Link>
          <Link href="/yapay-zeka-servisleri" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <Sparkles className="h-4 w-4" />
            Ücretsiz YZ Servisleri
          </Link>
          <Link href={user ? "/panel/isler/create" : "/auth/login?next=/panel/isler/create"} className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">İlan Ver</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <ModeToggle />
          {user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <Button variant="ghost" asChild className="text-sm">
                <Link href="/auth/login">Giriş Yap</Link>
              </Button>
              <Button asChild className="text-sm">
                <Link href="/auth/sign-up">Başlayın</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
