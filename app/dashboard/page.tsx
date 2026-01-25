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
      .eq("posted_by", user.id);

    const { count: applicationsCount } = await supabase
      .from("applications")
      .select("*, jobs!inner(*)", { count: "exact", head: true })
      .eq("jobs.posted_by", user.id);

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
            Tekrar hos geldin, {user?.user_metadata?.full_name?.split(" ")[0] || "Kullanici"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {"Istek "} {isEmployer ? "is ilanlarinizla" : "is aramanizla"} ilgili son durum
          </p>
        </div>
        {isEmployer && (
          <Button asChild>
            <Link href="/dashboard/jobs/new">
              <PlusCircle className="h-4 w-4 mr-2" />
              Yeni Ilan Ver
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
                <CardTitle className="text-sm font-medium">Aktif Isler</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.jobs}</div>
                <p className="text-xs text-muted-foreground">Yayinladiginiz isler</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Basvurular</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.applications}</div>
                <p className="text-xs text-muted-foreground">Toplam alinan basvuru</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Goruntulemeler</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">-</div>
                <p className="text-xs text-muted-foreground">Yakinda</p>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Basvurular</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.applications}</div>
                <p className="text-xs text-muted-foreground">Basvurdugunuz isler</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Kaydedilen Isler</CardTitle>
                <Bookmark className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.saved}</div>
                <p className="text-xs text-muted-foreground">Sonrasi icin kaydedilen</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Profil Goruntulemeler</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">-</div>
                <p className="text-xs text-muted-foreground">Yakinda</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hizli Islemler</CardTitle>
            <CardDescription>Baslamak icin yaygin gorevler</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {isEmployer ? (
              <>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/dashboard/jobs/new">
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Yeni is ilani ver
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/dashboard/applications">
                    <FileText className="h-4 w-4 mr-2" />
                    Basvurulari incele
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/dashboard/jobs">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Is ilanlarini yonet
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/jobs">
                    <Briefcase className="h-4 w-4 mr-2" />
                    YZ islerine goz at
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/dashboard/applications">
                    <FileText className="h-4 w-4 mr-2" />
                    Basvurulari takip et
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/dashboard/saved">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Kaydedilen isleri gor
                  </Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kaynaklar</CardTitle>
            <CardDescription>{isEmployer ? "Ise aliminizi" : "Is aramanizi"} gelistirmek icin ipuclari</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium text-sm">
                  {isEmployer ? "Harika Is Ilanlari Yazmak" : "YZ Icin CV Optimizasyonu"}
                </p>
                <p className="text-xs text-muted-foreground">5 dk okuma</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium text-sm">
                  {isEmployer ? "En Iyi YZ Yeteneklerini Cekmek" : "YZ Rolleri Icin Mulakat Ipuclari"}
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
