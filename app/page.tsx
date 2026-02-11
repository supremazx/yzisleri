import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";
import {
  BrainCircuit,
  Search,
  Building2,
  Users,
  Zap,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { FeaturedJobsSection } from "@/components/featured-jobs-section";


export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: featuredJobs } = await supabase
    .from("jobs")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(4);

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 py-16 md:py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              YZ Profesyonelleri İçin 1 Numaralı Platform
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Bir Sonraki{" "}
              <span className="text-primary">YZ Kariyerinizi</span> Bulun
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Makine öğrenimi, veri bilimi ve YZ mühendisliği pozisyonlarında
              işe alım yapan önde gelen şirketlerle bağlantı kurun.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild className="text-base px-8">
                <Link href="/isler">
                  <Search className="mr-2 h-4 w-4" />
                  İşleri Gör
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 bg-transparent">
                <Link href={user ? "/panel/isler/create" : "/auth/login?next=/panel/isler/create"}>
                  İlan Ver
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </section>

      <FeaturedJobsSection jobs={featuredJobs || []} />




      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-primary" />
              <span className="font-semibold">Yapayzekaisleri.dev</span>
            </div>
            <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <Link href="/isler" className="hover:text-foreground transition-colors">YZ İşleri</Link>
              <Link href="/companies" className="hover:text-foreground transition-colors">Türk YZ Girişimleri</Link>
              <Link href="/yapay-zeka-servisleri" className="hover:text-foreground transition-colors">Ücretsiz YZ Servisleri</Link>
              <Link href="/about" className="hover:text-foreground transition-colors">Hakkımızda</Link>
              <Link href="/iletisim" className="hover:text-foreground transition-colors">İletişim</Link>
            </nav>
            <p className="text-sm text-muted-foreground">
              &copy; 2026 Yapayzekaisleri.dev. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
