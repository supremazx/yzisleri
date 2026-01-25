import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { JobForm } from "@/components/job-form";

export default async function NewJobPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Only employers can post jobs
  if (user.user_metadata?.role !== "employer") {
    redirect("/dashboard");
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Post a New Job</h1>
        <p className="text-muted-foreground mt-1">
          Fill out the form below to create your job listing
        </p>
      </div>

      <JobForm userId={user.id} />
    </div>
  );
}
