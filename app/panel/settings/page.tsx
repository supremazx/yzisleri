import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { User, Bell, Shield } from "lucide-react";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user?.id)
    .single();

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold">Ayarlar</h1>
        <p className="text-muted-foreground mt-1">
          Hesap ayarlarınızı yönetin
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profil Bilgileri
            </CardTitle>
            <CardDescription>
              Kişisel bilgilerinizi güncelleyin
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Ad Soyad</Label>
              <Input
                id="fullName"
                defaultValue={profile?.full_name || user?.user_metadata?.full_name || ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-posta</Label>
              <Input id="email" type="email" defaultValue={user?.email || ""} disabled />
              <p className="text-xs text-muted-foreground">
                E-posta değiştirilemez
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Hakkında</Label>
              <Input
                id="bio"
                placeholder="Kendinizden bahsedin..."
                defaultValue={profile?.bio || ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Konum</Label>
              <Input
                id="location"
                placeholder="İstanbul, Türkiye"
                defaultValue={profile?.location || ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Web Sitesi</Label>
              <Input
                id="website"
                type="url"
                placeholder="https://websiteniz.com"
                defaultValue={profile?.website || ""}
              />
            </div>
            <Button>Değişiklikleri Kaydet</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Bildirimler
            </CardTitle>
            <CardDescription>
              Nasıl bildirim alacağınızı yapılandırın
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>E-posta Bildirimleri</Label>
                <p className="text-sm text-muted-foreground">
                  Başvurularınızla ilgili e-posta güncellemeleri alın
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>İş Uyarıları</Label>
                <p className="text-sm text-muted-foreground">
                  Profilinize uyan yeni işler hakkında bildirim alın
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Pazarlama E-postaları</Label>
                <p className="text-sm text-muted-foreground">
                  YZ Kariyer'den ipuçları ve güncellemeler alın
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
              Güvenlik
            </CardTitle>
            <CardDescription>
              Hesap güvenliğinizi yönetin
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div>
                <p className="font-medium">Şifre Değiştir</p>
                <p className="text-sm text-muted-foreground">
                  Hesap şifrenizi güncelleyin
                </p>
              </div>
              <Button variant="outline">Değiştir</Button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/20 bg-destructive/5">
              <div>
                <p className="font-medium text-destructive">Hesabı Sil</p>
                <p className="text-sm text-muted-foreground">
                  Hesabınızı ve verilerinizi kalıcı olarak silin
                </p>
              </div>
              <Button variant="destructive">Sil</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
