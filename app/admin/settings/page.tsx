import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings, Bell, Shield, Database } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { AdminSettingsForm } from "@/components/admin-settings-form";

export default async function AdminSettingsPage() {
  const supabase = await createClient();

  // Fetch settings
  const { data: settings } = await supabase
    .from("site_settings")
    .select("*")
    .single();

  // Deafult values if no record found (though SQL insert should have handled it)
  const defaultSettings = {
    site_name: "Yapayzekaisleri.dev | Bir takım işler...",
    site_description: "Türkiye'nin en kapsamlı yapay zeka iş ilanları platformu.",
    contact_email: "destek@yapayzekaisleri.dev"
  };

  const currentSettings = settings || defaultSettings;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Ayarlar</h1>
        <p className="text-muted-foreground mt-1">
          Platform ayarlarini yapilandirin
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Genel Ayarlar
            </CardTitle>
            <CardDescription>
              Temel platform yapilandirmasi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AdminSettingsForm settings={currentSettings} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Bildirimler
            </CardTitle>
            <CardDescription>
              E-posta bildirimlerini yapilandirin
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Yeni Is Bildirimleri</Label>
                <p className="text-sm text-muted-foreground">
                  Yeni isler yayinlandiginda yoneticileri bilgilendir
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Yeni Basvuru Bildirimleri</Label>
                <p className="text-sm text-muted-foreground">
                  Yeni basvurular yapildiginda isverenleri bilgilendir
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Haftalik Ozet</Label>
                <p className="text-sm text-muted-foreground">
                  Yoneticilere haftalik ozet gonder
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Guvenlik
            </CardTitle>
            <CardDescription>
              Guvenlik ve erisim ayarlari
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>E-posta Dogrulamasi Gerekli</Label>
                <p className="text-sm text-muted-foreground">
                  Kullanicilar ozelliklere erismeden once e-postalarini dogrulamali
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Is Ilanlarini Moderasyona Al</Label>
                <p className="text-sm text-muted-foreground">
                  Isler yayina girmeden once incelenmeli
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Veri Yonetimi
            </CardTitle>
            <CardDescription>
              Veritabani ve veri islemleri
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div>
                <p className="font-medium">Veriyi Disari Aktar</p>
                <p className="text-sm text-muted-foreground">
                  Tum platform verisini CSV olarak indir
                </p>
              </div>
              <Button variant="outline">Disari Aktar</Button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/20 bg-destructive/5">
              <div>
                <p className="font-medium text-destructive">Test Verisini Temizle</p>
                <p className="text-sm text-muted-foreground">
                  Tum test ve demo verisini kaldir
                </p>
              </div>
              <Button variant="destructive">Temizle</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
