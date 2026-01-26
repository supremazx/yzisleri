"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateSiteSettings } from "@/app/admin/settings/actions";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface AdminSettingsFormProps {
    settings: {
        site_name: string;
        site_description: string;
        contact_email: string;
    };
}

export function AdminSettingsForm({ settings }: AdminSettingsFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        const result = await updateSiteSettings(formData);
        setIsLoading(false);

        if (result.error) {
            toast.error("Hata: " + result.error);
        } else {
            toast.success("Ayarlar güncellendi");
        }
    }

    return (
        <form action={handleSubmit} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="siteName">Site Adı</Label>
                <Input
                    id="siteName"
                    name="siteName"
                    defaultValue={settings.site_name}
                    required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="siteDescription">Site Açıklaması</Label>
                <Input
                    id="siteDescription"
                    name="siteDescription"
                    defaultValue={settings.site_description}
                    required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="contactEmail">İletişim E-postası</Label>
                <Input
                    id="contactEmail"
                    name="contactEmail"
                    type="email"
                    defaultValue={settings.contact_email}
                    required
                />
            </div>
            <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Değişiklikleri Kaydet
            </Button>
        </form>
    );
}
