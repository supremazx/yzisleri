import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/header";
import { JobCard } from "@/components/job-card";
import { createClient } from "@/lib/supabase/server";
import {
  BrainCircuit,
  Search,
  Building2,
  Users,
  Zap,
  ArrowRight,
  Sparkles,
  Globe,
  TrendingUp,
} from "lucide-react";

const stats = [
  { label: "YZ Is Ilani", value: "2,500+", icon: Zap },
  { label: "Ise Alim Yapan Sirket", value: "500+", icon: Building2 },
  { label: "YZ Profesyoneli", value: "50,000+", icon: Users },
];

const categories = [
  "Makine Ogrenimi Muhendisi",
  "Veri Bilimci",
  "YZ Arastirma Bilimcisi",
  "MLOps Muhendisi",
  "NLP Muhendisi",
  "Bilgisayarli Goru Muhendisi",
  "YZ Urun Yoneticisi",
  "Derin Ogrenme Muhendisi",
];

export default async function HomePage() {
  const supabase = await createClient();

  const { data: featuredJobs } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              YZ Profesyonelleri Icin 1 Numarali Platform
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Bir Sonraki{" "}
              <span className="text-primary">YZ Kariyerinizi</span> Bulun
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Makine ogrenimi, veri bilimi ve YZ muhendisligi pozisyonlarinda
              ise alim yapan onde gelen sirketlerle baglanti kurun.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild className="text-base px-8">
                <Link href="/jobs">
                  <Search className="mr-2 h-4 w-4" />
                  Isleri Gor
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 bg-transparent">
                <Link href="/auth/sign-up">
                  Ilan Ver
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mt-16">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 border-b border-border/50 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Populer Pozisyonlar</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Link key={category} href={`/jobs?search=${encodeURIComponent(category)}`}>
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-pointer"
                >
                  {category}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Son YZ Isleri</h2>
              <p className="text-muted-foreground">Onde gelen sirketlerden yeni firsatlar</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/jobs">
                Tum isleri gor
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {featuredJobs && featuredJobs.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} showSaveButton={false} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed border-border">
              <BrainCircuit className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Henuz is ilani yok</h3>
              <p className="text-muted-foreground mb-4">Platformumuzda ilk is ilanini siz verin</p>
              <Button asChild>
                <Link href="/auth/sign-up">Ilan Ver</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary/5 border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <Globe className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              YZ Yetenekleri Ise Almaya Hazir misiniz?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Is ilaninizi yayin ve aktif olarak yeni firsatlar arayan binlerce nitelikli YZ profesyoneline ulasin.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild>
                <Link href="/auth/sign-up">
                  Bugün Ise Alima Baslayin
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/jobs">
                  Yetenekleri Kesfet
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-primary" />
              <span className="font-semibold">YZ Kariyer</span>
            </div>
            <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <Link href="/jobs" className="hover:text-foreground transition-colors">Isler</Link>
              <Link href="/companies" className="hover:text-foreground transition-colors">Sirketler</Link>
              <Link href="/about" className="hover:text-foreground transition-colors">Hakkimizda</Link>
              <Link href="/contact" className="hover:text-foreground transition-colors">Iletisim</Link>
              <Link href="/privacy" className="hover:text-foreground transition-colors">Gizlilik</Link>
            </nav>
            <p className="text-sm text-muted-foreground">
              2026 YZ Kariyer. Tum haklari saklidir.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
