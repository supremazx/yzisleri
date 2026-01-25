import { Suspense } from "react";
import { Header } from "@/components/header";
import { JobFilters } from "@/components/job-filters";
import { JobsList } from "@/components/jobs-list";
import { createClient } from "@/lib/supabase/server";
import { Loader2 } from "lucide-react";

interface JobsPageProps {
  searchParams: Promise<{
    search?: string;
    location_type?: string;
    employment_type?: string;
    experience?: string;
  }>;
}

async function JobsContent({ searchParams }: { searchParams: Awaited<JobsPageProps["searchParams"]> }) {
  const supabase = await createClient();

  let query = supabase
    .from("jobs")
    .select("*", { count: "exact" })
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(10);

  if (searchParams.search) {
    query = query.or(
      `title.ilike.%${searchParams.search}%,company_name.ilike.%${searchParams.search}%,skills.cs.{${searchParams.search}}`
    );
  }

  if (searchParams.location_type && searchParams.location_type !== "all") {
    query = query.eq("location_type", searchParams.location_type);
  }

  if (searchParams.employment_type && searchParams.employment_type !== "all") {
    query = query.eq("employment_type", searchParams.employment_type);
  }

  if (searchParams.experience && searchParams.experience !== "all") {
    query = query.eq("experience_level", searchParams.experience);
  }

  const { data: jobs, count } = await query;

  return <JobsList initialJobs={jobs || []} totalCount={count || 0} />;
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const params = await searchParams;
  
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">YZ Isleri</h1>
          <p className="text-muted-foreground">
            Yapay zeka alaninda bir sonraki firsatinizi kesfedin
          </p>
        </div>

        <div className="mb-8">
          <Suspense fallback={<div className="h-24 animate-pulse bg-muted rounded-lg" />}>
            <JobFilters />
          </Suspense>
        </div>

        <Suspense
          fallback={
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          }
        >
          <JobsContent searchParams={params} />
        </Suspense>
      </main>
    </div>
  );
}
