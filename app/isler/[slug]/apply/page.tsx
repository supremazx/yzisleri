"use client";

import React from "react"

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";

export default function ApplyPage() {
  const router = useRouter();
  const params = useParams();
  const [job, setJob] = useState<{ id: string; title: string; company_name: string; application_url?: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<{ id: string; email?: string; user_metadata?: { full_name?: string } } | null>(null);

  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (!user) {
        router.push(`/auth/login?next=/isler/${params.slug}/apply`);
        return;
      }

      const { data: jobData } = await supabase
        .from("jobs")
        .select("id, title, company_name, application_url, slug")
        .eq("slug", params.slug)
        .single();

      if (jobData) {
        if (jobData.application_url) {
          window.location.href = jobData.application_url;
        } else {
          setJob(jobData);
        }
      }
    }

    fetchData();
  }, [params.slug, router, supabase]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user || !job) return;

    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    const applicationData = {
      job_id: job.id,
      user_id: user.id,
      cover_letter: formData.get("cover_letter") as string,
      resume_url: formData.get("resume_url") as string,
      status: "pending",
    };

    const { error } = await supabase.from("applications").insert(applicationData);

    if (error) {
      if (error.code === "23505") {
        setError("Bu ise zaten basvurdunuz.");
      } else {
        setError(error.message);
      }
      setIsLoading(false);
      return;
    }

    setIsSubmitted(true);
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <CardTitle className="text-2xl">Basvuru Gonderildi!</CardTitle>
            <CardDescription>
              {job.company_name} sirketindeki {job.title} pozisyonu icin basvurunuz alindi.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              Ise alim ekibi basvurunuzu inceleyecek ve en kisa surede size donecektir.
            </p>
            <div className="flex flex-col gap-2">
              <Button asChild>
                <Link href="/panel/applications">Basvurularimi Gor</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/jobs">Daha Fazla Is Gor</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <Link
          href={`/isler/${params.slug}`}
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Ise don
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>{job.title} Icin Basvur</CardTitle>
            <CardDescription>
              {job.company_name} sirketinde
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-md">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name">Ad Soyad</Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={user?.user_metadata?.full_name || ""}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-posta</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={user?.email || ""}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="resume_url">Ozgecmis/CV Baglantisi</Label>
                <Input
                  id="resume_url"
                  name="resume_url"
                  type="url"
                  placeholder="https://drive.google.com/... veya LinkedIn profili"
                />
                <p className="text-xs text-muted-foreground">
                  Ozgecmisinize, CV'nize veya LinkedIn profilinize baglanti
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cover_letter">On Yazi</Label>
                <Textarea
                  id="cover_letter"
                  name="cover_letter"
                  rows={6}
                  placeholder="Bu pozisyonla neden ilgilendiginizi ve neden harika bir aday oldugunuzu anlatin..."
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Gonderiliyor...
                  </>
                ) : (
                  "Basvuruyu Gonder"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
