
import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Calendar, MapPin, Briefcase, Users, Eye } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";
import { DeleteJobButton } from "../delete-button";

interface DashboardJobPageProps {
    params: Promise<{ slug: string }>;
}

export default async function DashboardJobPage({ params }: DashboardJobPageProps) {
    const { slug } = await params;
    console.log(`[DashboardJob] Loading job slug: ${slug}`);
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/auth/login");
    }

    const { data: job } = await supabase
        .from("jobs")
        .select("*, applications(*)")
        .eq("slug", slug)
        .single();

    if (!job) {
        notFound();
    }

    // Security check: ensure user owns the job
    if (job.employer_id !== user.id) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold text-destructive">Yetkisiz Erişim</h1>
                <p className="text-muted-foreground mt-2">Bu ilanı görüntüleme yetkiniz yok.</p>
                <Button asChild className="mt-6">
                    <Link href="/panel/isler">İşlerime Dön</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/panel/isler">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">{job.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <span>{job.company}</span>
                        <span>•</span>
                        <Badge variant={job.is_active ? "default" : "secondary"}>
                            {job.is_active ? "Yayında" : "Pasif"}
                        </Badge>
                    </div>
                </div>
                <div className="ml-auto flex gap-2">
                    <Button variant="outline" asChild>
                        <Link href={`/isler/${job.slug}`} target="_blank">
                            <Eye className="h-4 w-4 mr-2" />
                            Görüntüle
                        </Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href={`/panel/isler/${job.slug}/edit`}>
                            <Edit className="h-4 w-4 mr-2" />
                            Düzenle
                        </Link>
                    </Button>
                    <DeleteJobButton jobId={job.id} />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>İlan Detayları</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>{job.location} ({job.location_type})</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Briefcase className="h-4 w-4 text-muted-foreground" />
                                <span>{job.employment_type}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span>{formatDistanceToNow(new Date(job.created_at), { addSuffix: true, locale: tr })}</span>
                            </div>
                        </div>

                        <div className="prose prose-sm max-w-none mt-6">
                            <h3 className="text-lg font-semibold">Açıklama</h3>
                            <p className="whitespace-pre-wrap">{job.description}</p>

                            {job.requirements && job.requirements.length > 0 && (
                                <>
                                    <h3 className="text-lg font-semibold mt-4">Gereksinimler</h3>
                                    <ul className="list-disc pl-5">
                                        {job.requirements.map((req: string, i: number) => (
                                            <li key={i}>{req}</li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Başvurular ({job.applications?.length || 0})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {job.applications && job.applications.length > 0 ? (
                                <ul className="space-y-2">
                                    {job.applications.slice(0, 5).map((app: any) => (
                                        <li key={app.id} className="text-sm p-2 bg-muted rounded">
                                            Başvuru #{app.id.substring(0, 6)}
                                            <div className="text-xs text-muted-foreground">
                                                {formatDistanceToNow(new Date(app.created_at), { addSuffix: true, locale: tr })}
                                            </div>
                                        </li>
                                    ))}
                                    {job.applications.length > 5 && (
                                        <li className="text-sm text-center text-muted-foreground pt-2">
                                            ve {job.applications.length - 5} diğer...
                                        </li>
                                    )}
                                </ul>
                            ) : (
                                <p className="text-muted-foreground text-sm">Henüz başvuru yok.</p>
                            )}
                            <Button variant="link" className="px-0 w-full mt-2" asChild>
                                <Link href={`/panel/applications?job=${job.id}`}>Tümünü Gör</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
