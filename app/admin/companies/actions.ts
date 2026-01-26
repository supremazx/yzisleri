"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

async function verifyAdmin() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.user_metadata?.role !== "admin") {
        throw new Error("Unauthorized");
    }
}

export async function adminGetCompanies() {
    await verifyAdmin();
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("companies")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Admin fetch error:", error);
        return [];
    }

    return data;
}

export async function toggleCompanyStatus(companyId: string, currentStatus: boolean) {
    await verifyAdmin();
    const supabase = await createClient();
    const { error } = await supabase
        .from("companies")
        .update({ is_active: !currentStatus })
        .eq("id", companyId);

    if (error) return { error: error.message };

    revalidatePath("/admin/companies");
    revalidatePath("/companies");
    return { success: true };
}

export async function deleteCompany(companyId: string) {
    await verifyAdmin();
    const supabase = await createClient();
    const { error } = await supabase
        .from("companies")
        .delete()
        .eq("id", companyId);

    if (error) return { error: error.message };

    revalidatePath("/admin/companies");
    revalidatePath("/companies");
    return { success: true };
}

export async function updateCompany(companyId: string, data: any) {
    await verifyAdmin();
    const supabase = await createClient();
    const { error } = await supabase
        .from("companies")
        .update(data)
        .eq("id", companyId);

    if (error) return { error: error.message };

    revalidatePath("/admin/companies");
    revalidatePath("/companies");
    return { success: true };
}
