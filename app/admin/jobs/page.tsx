import Link from "next/link";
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
import { Search, MoreHorizontal, Eye, Edit, Trash2, CheckCircle, XCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

const statusColors = {
  draft: "bg-muted text-muted-foreground",
  published: "bg-success/10 text-success border-success/20",
  closed: "bg-destructive/10 text-destructive border-destructive/20",
};

const statusLabels = {
  draft: "Taslak",
  published: "Yayinda",
  closed: "Kapali",
};

export default async function AdminJobsPage() {
  const supabase = await createClient();

  const { data: jobs } = await supabase
    .from("jobs")
    .select(`
      *,
      applications(count)
    `)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Isler</h1>
          <p className="text-muted-foreground mt-1">
            Tum is ilanlarini yonetin
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Is ara..." className="pl-9" />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Is</TableHead>
                  <TableHead>Sirket</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Basvurular</TableHead>
                  <TableHead>Yayinlama</TableHead>
                  <TableHead className="text-right">Islemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs && jobs.length > 0 ? (
                  jobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell>
                        <Link
                          href={`/admin/jobs/${job.id}`}
                          className="font-medium hover:text-primary transition-colors"
                        >
                          {job.title}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {job.location} - {job.location_type === "remote" ? "Uzaktan" : job.location_type === "hybrid" ? "Hibrit" : "Ofiste"}
                        </p>
                      </TableCell>
                      <TableCell>{job.company_name}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={statusColors[job.status as keyof typeof statusColors]}
                        >
                          {statusLabels[job.status as keyof typeof statusLabels]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {(job.applications as { count: number }[])?.[0]?.count || 0}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDistanceToNow(new Date(job.created_at), { addSuffix: true, locale: tr })}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/jobs/${job.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                Gor
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/admin/jobs/${job.id}/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Duzenle
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {job.status === "draft" && (
                              <DropdownMenuItem className="text-success">
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Yayinla
                              </DropdownMenuItem>
                            )}
                            {job.status === "published" && (
                              <DropdownMenuItem className="text-warning-foreground">
                                <XCircle className="mr-2 h-4 w-4" />
                                Kapat
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Sil
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      Is bulunamadi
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
