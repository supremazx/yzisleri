import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import { JobForm } from "@/components/job-form";

interface EditJobPageProps {
    params: Promise<{ slug: string }>;
}

export default async function EditJobPage({ params }: EditJobPageProps) {
    const { slug } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/auth/login");
    }

    const { data: job } = await supabase
        .from("jobs")
        .select("*")
        .eq("slug", slug)
        .single();

    if (!job) {
        notFound();
    }

    // Security check: ensure user owns the job
    if (job.employer_id !== user.id) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold text-destructive">Yetkisiz Erişim</h1>
                <p className="text-muted-foreground mt-2">Bu ilanı düzenleme yetkiniz yok.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">İş İlanını Düzenle</h1>
                <p className="text-muted-foreground mt-1">
                    {job.title} ilanını güncelleyin
                </p>
            </div>
            <JobForm job={job} userId={user.id} />
        </div>
    );
}
