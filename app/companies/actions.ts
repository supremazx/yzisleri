"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createCompany(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Giriş yapmanız gerekmektedir." };
    }

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const website = formData.get("website") as string;
    const location = formData.get("location") as string;

    const { error } = await supabase
        .from("companies")
        .insert({
            name,
            description,
            website,
            location,
            user_id: user.id,
            is_active: false // Approval required
        });

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/companies");
    return { success: true };
}

export async function getCompanies() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("companies")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching companies:", error);
        return [];
    }

    return data;
}
