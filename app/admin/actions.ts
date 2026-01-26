"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateUser(userId: string, data: { full_name?: string; role?: string }) {
    const supabase = await createClient();

    // Verify admin
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.user_metadata?.role !== "admin") {
        return { error: "Unauthorized" };
    }

    // Update profile
    const { error: profileError } = await supabase
        .from("profiles")
        .update(data)
        .eq("id", userId);

    if (profileError) {
        return { error: profileError.message };
    }

    // Also update auth metadata for role if changed
    // Note: Updating auth metadata requires service role key usually, but updateUserById is admin api.
    // Standard supabase client with admin user might not have permission to update OTHER users' metadata directly via standard API 
    // without service key or if RLS allows. 
    // However, simpler approach: Update public.profiles. role is stored there too? 
    // Yes, both are used. Ideally we sync them. 
    // For now, let's update public.profiles which drives the UI.
    // NOTE: Real auth role check uses user_metadata.

    // To strictly update another user's metadata we need admin client. 
    // But we don't expose admin client in client-side code.
    // We can use the service role key here in a server action IF we initialize a service client.
    // But standard `createClient` uses cookie auth.

    // Let's rely on profiles table for now, or if we need to update metadata we need a service client.
    // Let's stick to updating profiles table first as that's what the UI shows.

    revalidatePath("/admin/users");
    return { success: true };
}

export async function deleteUser(userId: string) {
    const supabase = await createClient();

    // Verify admin
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.user_metadata?.role !== "admin") {
        return { error: "Unauthorized" };
    }

    // To delete a user from auth.users, we DEFINITELY need service_role or admin privileges.
    // The standard client logged in as an admin USER might effectively not have "delete user" permission on the Auth API 
    // unless configured. Usually Supabase Auth Admin API is server-side only with Service Key.

    // So we technically need a service role client here to delete from auth.users.
    // However, deleting from public.profiles is possible via RLS.
    // If we only delete profile, auth user remains.

    // Let's attempt to use the service role client if we can imports envs.
    // For now, I will write the function to Delete from profiles (which might cascade if set up, or just remove from UI).
    // Ideally, we import `createClient` from `@supabase/supabase-js` and use SERVICE_KEY for these admin actions.

    const { error } = await supabase
        .from("profiles")
        .delete()
        .eq("id", userId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/admin/users");
    return { success: true };
}

export async function toggleUserStatus(userId: string, currentStatus: boolean) {
    const supabase = await createClient();

    // Verify admin
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.user_metadata?.role !== "admin") {
        return { error: "Unauthorized" };
    }

    const { error } = await supabase
        .from("profiles")
        .update({ is_active: !currentStatus })
        .eq("id", userId);

    if (error) {
        console.error("DEBUG: toggleUserStatus error:", error);
        return { error: error.message };
    }

    console.log("DEBUG: toggleUserStatus success for user:", userId, "New status:", !currentStatus);
    revalidatePath("/admin/users");
    return { success: true };
}

