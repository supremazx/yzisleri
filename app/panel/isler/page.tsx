import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Briefcase, Edit, Eye } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";
import { DeleteJobButton } from "./delete-button";

const statusColors = {
  draft: "bg-muted text-muted-foreground",
  published: "bg-success/10 text-success border-success/20",
  closed: "bg-destructive/10 text-destructive border-destructive/20",
};

const statusLabels = {
  draft: "Taslak",
  published: "Yayinda",
  closed: "Kapandi",
};

export default async function MyJobsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: jobs } = await supabase
    .from("jobs")
    .select("*, applications(count)")
    .eq("employer_id", user?.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">İşlerim</h1>
          <p className="text-muted-foreground mt-1">
            İş ilanlarınızı yönetin
          </p>
        </div>
        <Button asChild>
          <Link href="/panel/isler/create">
            <PlusCircle className="h-4 w-4 mr-2" />
            Yeni İlan Ver
          </Link>
        </Button>
      </div>

      {jobs && jobs.length > 0 ? (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id} className="hover:border-primary/30 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Link
                        href={`/panel/isler/${job.slug}`}
                        className="font-semibold text-lg hover:text-primary transition-colors"
                      >
                        {job.title}
                      </Link>
                      <Badge
                        variant="outline"
                        className={job.is_active ? statusColors.published : statusColors.draft}
                      >
                        {job.is_active ? "Yayında" : "Pasif"}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span>{job.company}</span>
                      <span>{job.location}</span>
                      <span>
                        {(job.applications as unknown as { count: number }[])?.[0]?.count || 0} başvuru
                      </span>
                      <span>{formatDistanceToNow(new Date(job.created_at), { addSuffix: true, locale: tr })}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link href={`/isler/${job.slug}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/panel/isler/${job.slug}/edit`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <DeleteJobButton jobId={job.id} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/30 rounded-lg border border-dashed border-border">
          <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Henüz ilan yok</h3>
          <p className="text-muted-foreground mb-4">
            İlk iş ilanınızı oluşturun
          </p>
          <Button asChild>
            <Link href="/panel/isler/create">
              <PlusCircle className="h-4 w-4 mr-2" />
              İlk İlanı Ver
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
