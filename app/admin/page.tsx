import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase, FileText, TrendingUp, Activity } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  // Fetch stats
  const [
    { count: usersCount },
    { count: jobsCount },
    { count: applicationsCount },
    { count: publishedJobsCount },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("jobs").select("*", { count: "exact", head: true }),
    supabase.from("applications").select("*", { count: "exact", head: true }),
    supabase.from("jobs").select("*", { count: "exact", head: true }).eq("is_active", true),
  ]);

  // Fetch recent jobs
  const { data: recentJobs } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  // Fetch recent applications
  const { data: recentApplications } = await supabase
    .from("applications")
    .select(`
      *,
      jobs(title, company_name),
      profiles:user_id(full_name)
    `)
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Yönetici Paneli</h1>
        <p className="text-muted-foreground mt-1">
          YZ Kariyer platformunuzun genel görünümü
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Toplam Kullanıcı</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usersCount || 0}</div>
            <p className="text-xs text-muted-foreground">Kayıtlı hesaplar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Toplam İş</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobsCount || 0}</div>
            <p className="text-xs text-muted-foreground">
              {publishedJobsCount || 0} yayında
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Başvurular</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{applicationsCount || 0}</div>
            <p className="text-xs text-muted-foreground">Toplam gönderilen</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dönüşüm</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {jobsCount && applicationsCount
                ? Math.round((applicationsCount / jobsCount) * 100) / 100
                : 0}
            </div>
            <p className="text-xs text-muted-foreground">İş başı başvuru</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Son İşler
            </CardTitle>
            <CardDescription>Platformdaki son iş ilanları</CardDescription>
          </CardHeader>
          <CardContent>
            {recentJobs && recentJobs.length > 0 ? (
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <Link
                        href={`/admin/jobs/${job.id}`}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {job.title}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {job.company_name}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${job.is_active
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                        }`}
                    >
                      {job.is_active ? "Yayında" : "Kapalı"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                Henüz iş ilanı yok
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Son Başvurular
            </CardTitle>
            <CardDescription>Son gönderilen başvurular</CardDescription>
          </CardHeader>
          <CardContent>
            {recentApplications && recentApplications.length > 0 ? (
              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="font-medium">
                        {(app.profiles as { full_name?: string })?.full_name || "Bilinmeyen"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {app.jobs?.title} için başvurdu
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${app.status === "pending"
                        ? "bg-warning/10 text-warning-foreground"
                        : app.status === "reviewing"
                          ? "bg-primary/10 text-primary"
                          : app.status === "offered"
                            ? "bg-success/10 text-success"
                            : "bg-muted text-muted-foreground"
                        }`}
                    >
                      {app.status === "pending" ? "Beklemede" : app.status === "reviewing" ? "İnceleniyor" : app.status === "offered" ? "Teklif Verildi" : app.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                Henüz başvuru yok
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
