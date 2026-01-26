import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { JobForm } from "@/components/job-form";

export default async function NewJobPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Check role from profiles table (source of truth)
  const { data: profile } = await supabase
    .from("profiles")
    .select("is_employer, is_admin")
    .eq("id", user.id)
    .single();

  // Allow everyone to access job posting for now to improve UX
  // We can add employer profile completion steps later inside the form usage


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
