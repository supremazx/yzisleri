import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";
import { AdminUserActions } from "@/components/admin-user-actions";

const roleColors = {
  admin: "bg-destructive/10 text-destructive border-destructive/20",
  employer: "bg-primary/10 text-primary border-primary/20",
  job_seeker: "bg-accent/10 text-accent-foreground border-accent/20",
};

const roleLabels = {
  admin: "Yonetici",
  employer: "Isveren",
  job_seeker: "Is Arayan",
};

export default async function AdminUsersPage() {
  const supabase = await createClient();

  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  async function deleteUser(formData: FormData) {
    "use server";
    // Implement delete logic here if needed, for now just a placeholder or link to Supabase dashboard
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Kullanıcılar</h1>
          <p className="text-muted-foreground mt-1">
            Tüm kayıtlı kullanıcıları yönetin
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Kullanıcı ara..." className="pl-9" />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kullanıcı</TableHead>
                  <TableHead>E-posta</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Katılım</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles && profiles.length > 0 ? (
                  profiles.map((profile) => {
                    const initials = profile.full_name
                      ?.split(" ")
                      .map((n: string) => n[0])
                      .join("")
                      .toUpperCase() || "K";

                    return (
                      <TableRow key={profile.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarFallback className="bg-primary/10 text-primary text-sm">
                                {initials}
                              </AvatarFallback>
                            </Avatar>
                            <p className="font-medium">{profile.full_name || "Bilinmeyen"}</p>
                          </div>
                        </TableCell>
                        <TableCell>{profile.email}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={roleColors[profile.role as keyof typeof roleColors] || roleColors.job_seeker}
                          >
                            {roleLabels[profile.role as keyof typeof roleLabels] || "İş Arayan"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDistanceToNow(new Date(profile.created_at), { addSuffix: true, locale: tr })}
                        </TableCell>
                        <TableCell>
                          {profile.is_active !== false ? (
                            <Badge className="bg-success/10 text-success border-success/20">Aktif</Badge>
                          ) : (
                            <Badge variant="outline" className="bg-muted text-muted-foreground">Pasif</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <AdminUserActions profile={profile} />
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      Kullanıcı bulunamadı
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
