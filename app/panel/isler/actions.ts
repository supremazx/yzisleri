"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function deleteJob(jobId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Unauthorized");
    }

    const { error } = await supabase
        .from("jobs")
        .delete()
        .eq("id", jobId)
        .eq("employer_id", user.id); // Ensure user is the owner

    if (error) {
        throw new Error(error.message);
    }

    revalidatePath("/panel/isler");
}
