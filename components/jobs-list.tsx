"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { JobCard } from "./job-card";
import { Button } from "@/components/ui/button";
import { Loader2, Briefcase } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useSearchParams } from "next/navigation";

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  location_type: "remote" | "hybrid" | "onsite";
  employment_type: "full_time" | "part_time" | "contract" | "internship";
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  skills: string[];
  created_at: string;
  is_saved?: boolean;
}

interface JobsListProps {
  initialJobs: Job[];
  totalCount: number;
}

export function JobsList({ initialJobs, totalCount }: JobsListProps) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [hasMore, setHasMore] = useState(initialJobs.length < totalCount);
  const [isPending, startTransition] = useTransition();
  const searchParams = useSearchParams();
  const supabase = createClient();

  useEffect(() => {
    setJobs(initialJobs);
    setHasMore(initialJobs.length < totalCount);
  }, [initialJobs, totalCount]);

  const loadMore = useCallback(() => {
    startTransition(async () => {
      let query = supabase
        .from("jobs")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .range(jobs.length, jobs.length + 9);

      const search = searchParams.get("search");
      const locationType = searchParams.get("location_type");
      const employmentType = searchParams.get("employment_type");

      if (search) {
        query = query.or(`title.ilike.%${search}%,company_name.ilike.%${search}%`);
      }
      if (locationType && locationType !== "all") {
        query = query.eq("location_type", locationType);
      }
      if (employmentType && employmentType !== "all") {
        query = query.eq("employment_type", employmentType);
      }

      const { data } = await query;

      if (data) {
        const newJobs = [...jobs, ...data];
        setJobs(newJobs);
        setHasMore(newJobs.length < totalCount);
      }
    });
  }, [jobs, searchParams, totalCount, supabase]);

  const handleSaveJob = useCallback(async (jobId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      window.location.href = "/auth/login";
      return;
    }

    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;

    if (job.is_saved) {
      await supabase.from("saved_jobs").delete().eq("job_id", jobId).eq("user_id", user.id);
    } else {
      await supabase.from("saved_jobs").insert({ job_id: jobId, user_id: user.id });
    }

    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, is_saved: !j.is_saved } : j))
    );
  }, [jobs, supabase]);

  if (jobs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
          <Briefcase className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">Is bulunamadi</h3>
        <p className="text-muted-foreground">
          Daha fazla firsat bulmak icin arama veya filtreleri degistirin.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground mb-4">
        {totalCount} isin {jobs.length} tanesi gosteriliyor
      </div>

      <div className="space-y-3">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} onSave={handleSaveJob} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center pt-4">
          <Button variant="outline" onClick={loadMore} disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Yukleniyor...
              </>
            ) : (
              "Daha fazla is yukle"
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
