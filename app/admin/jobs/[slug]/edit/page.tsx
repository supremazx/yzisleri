import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { JobForm } from "@/components/job-form";

interface AdminEditJobPageProps {
    params: Promise<{ slug: string }>;
}

export default async function AdminEditJobPage({ params }: AdminEditJobPageProps) {
    const { slug } = await params;
    const supabase = await createClient();

    const { data: job } = await supabase
        .from("jobs")
        .select("*")
        .eq("slug", slug)
        .single();

    if (!job) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">İş İlanını Düzenle</h1>
                <p className="text-muted-foreground mt-1">
                    {job.title} ilanını güncelleyin
                </p>
            </div>
            <JobForm job={job} userId={job.employer_id} />
        </div>
    );
}
