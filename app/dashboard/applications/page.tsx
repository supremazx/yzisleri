import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Building2, MapPin, ExternalLink } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

const statusColors = {
  pending: "bg-warning/10 text-warning-foreground border-warning/20",
  reviewing: "bg-primary/10 text-primary border-primary/20",
  interviewed: "bg-accent/10 text-accent-foreground border-accent/20",
  offered: "bg-success/10 text-success border-success/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
  withdrawn: "bg-muted text-muted-foreground",
};

const statusLabels = {
  pending: "Beklemede",
  reviewing: "Inceleniyor",
  interviewed: "Mulakat Yapildi",
  offered: "Teklif Verildi",
  rejected: "Reddedildi",
  withdrawn: "Geri Cekildi",
};

export default async function ApplicationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const isEmployer = user?.user_metadata?.role === "employer";

  let applications;

  if (isEmployer) {
    // Fetch applications for employer's jobs
    const { data } = await supabase
      .from("applications")
      .select(`
        *,
        jobs!inner(*),
        profiles:user_id(full_name, email)
      `)
      .eq("jobs.posted_by", user?.id)
      .order("created_at", { ascending: false });
    applications = data;
  } else {
    // Fetch user's own applications
    const { data } = await supabase
      .from("applications")
      .select(`
        *,
        jobs(*)
      `)
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false });
    applications = data;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          {isEmployer ? "Alinan Basvurular" : "Basvurularim"}
        </h1>
        <p className="text-muted-foreground mt-1">
          {isEmployer
            ? "Is ilanlariniza yapilan basvurulari inceleyin ve yonetin"
            : "Is basvurularinizin durumunu takip edin"}
        </p>
      </div>

      {applications && applications.length > 0 ? (
        <div className="space-y-4">
          {applications.map((application) => (
            <Card key={application.id} className="hover:border-primary/30 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    {isEmployer ? (
                      <>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-semibold text-lg">
                            {(application.profiles as { full_name?: string })?.full_name || "Bilinmeyen Aday"}
                          </span>
                          <Badge
                            variant="outline"
                            className={statusColors[application.status as keyof typeof statusColors]}
                          >
                            {statusLabels[application.status as keyof typeof statusLabels]}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Basvurulan:{" "}
                          <Link
                            href={`/jobs/${application.jobs.id}`}
                            className="text-primary hover:underline"
                          >
                            {application.jobs.title}
                          </Link>
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-3 mb-2">
                          <Link
                            href={`/jobs/${application.jobs.id}`}
                            className="font-semibold text-lg hover:text-primary transition-colors"
                          >
                            {application.jobs.title}
                          </Link>
                          <Badge
                            variant="outline"
                            className={statusColors[application.status as keyof typeof statusColors]}
                          >
                            {statusLabels[application.status as keyof typeof statusLabels]}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-3.5 w-3.5" />
                            {application.jobs.company_name}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {application.jobs.location}
                          </span>
                        </div>
                      </>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      {formatDistanceToNow(new Date(application.created_at), { addSuffix: true, locale: tr })} basvuruldu
                    </p>
                  </div>

                  <Button variant="outline" size="sm" asChild>
                    <Link href={isEmployer ? `/dashboard/applications/${application.id}` : `/jobs/${application.jobs.id}`}>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      {isEmployer ? "Incele" : "Isi Gor"}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/30 rounded-lg border border-dashed border-border">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">
            {isEmployer ? "Henuz basvuru yok" : "Henuz basvuru yapmadınız"}
          </h3>
          <p className="text-muted-foreground mb-4">
            {isEmployer
              ? "Adaylar islerinize basvurdugunda burada gorunecekler"
              : "Basvurularinizi burada takip etmek icin islere basvurmaya baslayin"}
          </p>
          {!isEmployer && (
            <Button asChild>
              <Link href="/jobs">Islere Goz At</Link>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
