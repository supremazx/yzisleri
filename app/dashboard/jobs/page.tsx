import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Briefcase, Edit, Eye, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const statusColors = {
  draft: "bg-muted text-muted-foreground",
  published: "bg-success/10 text-success border-success/20",
  closed: "bg-destructive/10 text-destructive border-destructive/20",
};

const statusLabels = {
  draft: "Draft",
  published: "Published",
  closed: "Closed",
};

export default async function MyJobsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: jobs } = await supabase
    .from("jobs")
    .select("*, applications(count)")
    .eq("posted_by", user?.id)
    .order("created_at", { ascending: false });

  const isEmployer = user?.user_metadata?.role === "employer";

  if (!isEmployer) {
    return (
      <div className="text-center py-16">
        <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Employer Access Required</h2>
        <p className="text-muted-foreground mb-4">
          This section is for employers to manage their job postings.
        </p>
        <Button asChild>
          <Link href="/jobs">Browse Jobs Instead</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Jobs</h1>
          <p className="text-muted-foreground mt-1">
            Manage your job postings
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/jobs/new">
            <PlusCircle className="h-4 w-4 mr-2" />
            Post New Job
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
                        href={`/dashboard/jobs/${job.id}`}
                        className="font-semibold text-lg hover:text-primary transition-colors"
                      >
                        {job.title}
                      </Link>
                      <Badge
                        variant="outline"
                        className={statusColors[job.status as keyof typeof statusColors]}
                      >
                        {statusLabels[job.status as keyof typeof statusLabels]}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span>{job.company_name}</span>
                      <span>{job.location}</span>
                      <span>
                        {(job.applications as { count: number }[])?.[0]?.count || 0} applications
                      </span>
                      <span>Posted {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/jobs/${job.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/dashboard/jobs/${job.id}/edit`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/30 rounded-lg border border-dashed border-border">
          <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No jobs posted yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first job posting to start attracting AI talent
          </p>
          <Button asChild>
            <Link href="/dashboard/jobs/new">
              <PlusCircle className="h-4 w-4 mr-2" />
              Post Your First Job
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
