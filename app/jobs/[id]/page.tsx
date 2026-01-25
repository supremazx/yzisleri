import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { createClient } from "@/lib/supabase/server";
import {
  MapPin,
  Clock,
  DollarSign,
  Building2,
  Briefcase,
  GraduationCap,
  ArrowLeft,
  ExternalLink,
  Share2,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

interface JobPageProps {
  params: Promise<{ id: string }>;
}

const locationTypeLabels = {
  remote: "Uzaktan",
  hybrid: "Hibrit",
  onsite: "Ofiste",
};

const employmentTypeLabels = {
  full_time: "Tam Zamanli",
  part_time: "Yari Zamanli",
  contract: "Sozlesmeli",
  internship: "Staj",
};

const experienceLevelLabels = {
  entry: "Baslangic Seviye",
  mid: "Orta Seviye",
  senior: "Kidemli",
  lead: "Lider/Uzman",
};

function formatSalary(min: number | null, max: number | null, currency: string) {
  if (!min && !max) return null;
  const formatter = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: currency || "TRY",
    maximumFractionDigits: 0,
  });
  if (min && max) {
    return `${formatter.format(min)} - ${formatter.format(max)}`;
  }
  if (min) return `${formatter.format(min)}+`;
  if (max) return `${formatter.format(max)}'e kadar`;
  return null;
}

export default async function JobPage({ params }: JobPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: job } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .eq("status", "published")
    .single();

  if (!job) {
    notFound();
  }

  const salary = formatSalary(job.salary_min, job.salary_max, job.salary_currency);
  const postedAgo = formatDistanceToNow(new Date(job.created_at), { addSuffix: true, locale: tr });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Link
          href="/jobs"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Islere don
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-secondary-foreground font-bold text-lg">
                    {job.company_name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="h-4 w-4" />
                      <span className="font-medium">{job.company_name}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="secondary">{locationTypeLabels[job.location_type as keyof typeof locationTypeLabels]}</Badge>
                  <Badge variant="outline">{employmentTypeLabels[job.employment_type as keyof typeof employmentTypeLabels]}</Badge>
                  {job.experience_level && (
                    <Badge variant="outline">
                      {experienceLevelLabels[job.experience_level as keyof typeof experienceLevelLabels]}
                    </Badge>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{job.location}</span>
                  </div>
                  {salary && (
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span>{salary}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <span>{employmentTypeLabels[job.employment_type as keyof typeof employmentTypeLabels]}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{postedAgo}</span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="prose prose-neutral dark:prose-invert max-w-none">
                  <h3 className="text-lg font-semibold mb-4">Is Tanimi</h3>
                  <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                    {job.description}
                  </div>

                  {job.requirements && (
                    <>
                      <h3 className="text-lg font-semibold mt-8 mb-4">Gereksinimler</h3>
                      <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                        {job.requirements}
                      </div>
                    </>
                  )}

                  {job.benefits && (
                    <>
                      <h3 className="text-lg font-semibold mt-8 mb-4">Yan Haklar</h3>
                      <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                        {job.benefits}
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <Button className="w-full mb-3" size="lg" asChild>
                  <Link href={`/jobs/${job.id}/apply`}>
                    Simdi Basvur
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="w-full bg-transparent" size="lg">
                  <Share2 className="mr-2 h-4 w-4" />
                  Isi Paylas
                </Button>
              </CardContent>
            </Card>

            {job.skills && job.skills.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Gerekli Beceriler
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill: string) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="bg-primary/5 border-primary/20 text-primary"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  {job.company_name} Hakkinda
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {job.company_name} ve YZ teknolojisini ilerleten misyonlari hakkinda daha fazla bilgi edinin.
                </p>
                <Button variant="link" className="p-0 h-auto mt-2" asChild>
                  <Link href={`/companies/${job.company_name.toLowerCase().replace(/\s+/g, "-")}`}>
                    Sirket Profilini Gor
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
