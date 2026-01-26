import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  Bookmark,
  TrendingUp,
  PlusCircle,
  ArrowRight,
} from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const isEmployer = user?.user_metadata?.role === "employer";
  const isJobSeeker = user?.user_metadata?.role === "job_seeker";

  // Fetch stats based on user role
  let stats = {
    jobs: 0,
    applications: 0,
    saved: 0,
  };

  if (isEmployer && user) {
    const { count: jobsCount } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true })
      .eq("employer_id", user.id);

    const { count: applicationsCount } = await supabase
      .from("applications")
      .select("*, jobs!inner(*)", { count: "exact", head: true })
      .eq("jobs.employer_id", user.id);

    stats.jobs = jobsCount || 0;
    stats.applications = applicationsCount || 0;
  } else if (user) {
    const { count: applicationsCount } = await supabase
      .from("applications")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    const { count: savedCount } = await supabase
      .from("saved_jobs")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    stats.applications = applicationsCount || 0;
    stats.saved = savedCount || 0;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Tekrar hoş geldin, {user?.user_metadata?.full_name?.split(" ")[0] || "Kullanıcı"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {"İstek "} {isEmployer ? "iş ilanlarınızla" : "iş aramanızla"} ilgili son durum
          </p>
        </div>
        {isEmployer && (
          <Button asChild size="sm">
            <Link href="/panel/isler/create">
              <PlusCircle className="mr-2 h-4 w-4" />
              Yeni İlan
            </Link>
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {isEmployer ? (
          <>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aktif İşler</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.jobs}</div>
                <p className="text-xs text-muted-foreground">Yayınladığınız işler</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Başvurular</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.applications}</div>
                <p className="text-xs text-muted-foreground">Toplam alınan başvuru</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Görüntülemeler</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">-</div>
                <p className="text-xs text-muted-foreground">Yakında</p>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Başvurular</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.applications}</div>
                <p className="text-xs text-muted-foreground">Başvurduğunuz işler</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Kaydedilen İşler</CardTitle>
                <Bookmark className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.saved}</div>
                <p className="text-xs text-muted-foreground">Sonrası için kaydedilen</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Profil Görüntülemeler</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">-</div>
                <p className="text-xs text-muted-foreground">Yakında</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hızlı İşlemler</CardTitle>
            <CardDescription>Başlamak için yaygın görevler</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {isEmployer ? (
              <>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/panel/isler/create">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Yeni İlan Yayınla
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/panel/applications">
                    <FileText className="h-4 w-4 mr-2" />
                    Başvuruları incele
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/panel/isler">
                    <Briefcase className="h-4 w-4 mr-2" />
                    İş ilanlarını yönet
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/jobs">
                    <Briefcase className="h-4 w-4 mr-2" />
                    YZ işlerine göz at
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/panel/applications">
                    <FileText className="h-4 w-4 mr-2" />
                    Başvuruları takip et
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/panel/saved">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Kaydedilen işleri gör
                  </Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kaynaklar</CardTitle>
            <CardDescription>{isEmployer ? "İşe alımınızı" : "İş aramanızı"} geliştirmek için ipuçları</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium text-sm">
                  {isEmployer ? "Harika İş İlanları Yazmak" : "YZ İçin CV Optimizasyonu"}
                </p>
                <p className="text-xs text-muted-foreground">5 dk okuma</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium text-sm">
                  {isEmployer ? "En İyi YZ Yeteneklerini Çekmek" : "YZ Rolleri İçin Mülakat İpuçları"}
                </p>
                <p className="text-xs text-muted-foreground">8 dk okuma</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
