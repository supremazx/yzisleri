"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateSiteSettings(formData: FormData) {
    const supabase = await createClient();

    // Verify admin
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    // Check if user is admin in profiles
    const { data: profile } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();

    if (!profile?.is_admin) {
        return { error: "Unauthorized: Admins only" };
    }

    const siteName = formData.get("siteName") as string;
    const siteDescription = formData.get("siteDescription") as string;
    const contactEmail = formData.get("contactEmail") as string;

    const { error } = await supabase
        .from("site_settings")
        .update({
            site_name: siteName,
            site_description: siteDescription,
            contact_email: contactEmail,
            updated_at: new Date().toISOString(),
        })
        .eq("id", 1);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/", "layout"); // Revalidate everything since site name might be in header/layout
    return { success: true };
}
