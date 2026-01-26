import { createClient } from "@/lib/supabase/server";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AdminCompanyActions } from "@/components/admin-company-actions";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { Building2, Globe, MapPin, Calendar } from "lucide-react";

export default async function AdminCompaniesPage() {
    const supabase = await createClient();

    const { data: companies, error } = await supabase
        .from("companies")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        return <div className="p-4 text-destructive">Hata: {error.message}</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Girişim Yönetimi</h1>
                    <p className="text-muted-foreground mt-1">
                        Platformdaki tüm yapay zeka girişimlerini yönetin ve onaylayın.
                    </p>
                </div>
            </div>

            <div className="border rounded-lg bg-card shadow-sm overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/50">
                            <TableHead className="w-[250px]">Girişim Bilgisi</TableHead>
                            <TableHead>Konum</TableHead>
                            <TableHead>Eklenme Tarihi</TableHead>
                            <TableHead>Durum</TableHead>
                            <TableHead className="text-right">İşlemler</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {companies && companies.length > 0 ? (
                            companies.map((company) => (
                                <TableRow key={company.id} className="hover:bg-muted/30 transition-colors">
                                    <TableCell>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 font-semibold text-foreground">
                                                <Building2 className="h-4 w-4 text-primary" />
                                                {company.name}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                <Globe className="h-3 w-3" />
                                                <a
                                                    href={company.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="hover:text-primary transition-colors truncate max-w-[180px]"
                                                >
                                                    {company.website.replace(/^https?:\/\//, '')}
                                                </a>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <MapPin className="h-4 w-4" />
                                            {company.location || "Belirtilmemiş"}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="h-4 w-4" />
                                            {format(new Date(company.created_at), "d MMMM yyyy", { locale: tr })}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={company.is_active ? "default" : "secondary"}
                                            className={company.is_active ? "bg-success/10 text-success border-success/20 hover:bg-success/20" : "bg-warning/10 text-warning border-warning/20 hover:bg-warning/20"}
                                        >
                                            {company.is_active ? "Onaylı" : "Beklemede"}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <AdminCompanyActions company={company} />
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                    Henüz girişim eklenmemiş.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
