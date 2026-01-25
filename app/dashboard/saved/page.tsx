import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { JobCard } from "@/components/job-card";
import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-react";

export default async function SavedJobsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: savedJobs } = await supabase
    .from("saved_jobs")
    .select(`
      *,
      jobs(*)
    `)
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false });

  const jobs = savedJobs?.map((saved) => ({
    ...saved.jobs,
    is_saved: true,
  })) || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Kaydedilen Isler</h1>
        <p className="text-muted-foreground mt-1">
          Sonrasi icin kaydettiginiz isler
        </p>
      </div>

      {jobs.length > 0 ? (
        <div className="space-y-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} showSaveButton={false} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/30 rounded-lg border border-dashed border-border">
          <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Kaydedilen is yok</h3>
          <p className="text-muted-foreground mb-4">
            Daha sonra incelemek icin goz atarken isleri kaydedin
          </p>
          <Button asChild>
            <Link href="/jobs">Islere Goz At</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
