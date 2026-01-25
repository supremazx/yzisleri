"use client";

import React from "react"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, X, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface JobFormProps {
  job?: {
    id: string;
    title: string;
    company_name: string;
    description: string;
    requirements: string;
    benefits: string;
    location: string;
    location_type: string;
    employment_type: string;
    experience_level: string;
    salary_min: number | null;
    salary_max: number | null;
    salary_currency: string;
    skills: string[];
    application_url: string;
    status: string;
  };
  userId: string;
}

export function JobForm({ job, userId }: JobFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skills, setSkills] = useState<string[]>(job?.skills || []);
  const [skillInput, setSkillInput] = useState("");

  const supabase = createClient();

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    const jobData = {
      title: formData.get("title") as string,
      company_name: formData.get("company_name") as string,
      description: formData.get("description") as string,
      requirements: formData.get("requirements") as string,
      benefits: formData.get("benefits") as string,
      location: formData.get("location") as string,
      location_type: formData.get("location_type") as string,
      employment_type: formData.get("employment_type") as string,
      experience_level: formData.get("experience_level") as string,
      salary_min: formData.get("salary_min") ? Number(formData.get("salary_min")) : null,
      salary_max: formData.get("salary_max") ? Number(formData.get("salary_max")) : null,
      salary_currency: formData.get("salary_currency") as string || "TRY",
      skills,
      application_url: formData.get("application_url") as string,
      status: formData.get("status") as string || "draft",
      posted_by: userId,
    };

    try {
      if (job) {
        const { error } = await supabase
          .from("jobs")
          .update(jobData)
          .eq("id", job.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from("jobs").insert(jobData);
        if (error) throw error;
      }

      router.push("/dashboard/jobs");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Is kaydedilemedi");
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-md">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Temel Bilgiler</CardTitle>
          <CardDescription>Pozisyon hakkinda temel bilgiler</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Is Unvani *</Label>
              <Input
                id="title"
                name="title"
                placeholder="orn. Kidemli Makine Ogrenimi Muhendisi"
                defaultValue={job?.title}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company_name">Sirket Adi *</Label>
              <Input
                id="company_name"
                name="company_name"
                placeholder="orn. OpenAI"
                defaultValue={job?.company_name}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Is Tanimi *</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Rolu, sorumlulukları ve bu firsati heyecan verici kilan seyleri tanimlayin..."
              rows={6}
              defaultValue={job?.description}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="requirements">Gereksinimler</Label>
            <Textarea
              id="requirements"
              name="requirements"
              placeholder="Gereken nitelikleri, deneyimi ve becerileri listeleyin..."
              rows={4}
              defaultValue={job?.requirements}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="benefits">Yan Haklar</Label>
            <Textarea
              id="benefits"
              name="benefits"
              placeholder="Ucret, avantajlar ve yan haklari tanimlayin..."
              rows={4}
              defaultValue={job?.benefits}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Konum ve Tur</CardTitle>
          <CardDescription>Isin nerede ve nasil yapilacagi</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Konum *</Label>
              <Input
                id="location"
                name="location"
                placeholder="orn. Istanbul, Turkiye veya Dunya Geneli"
                defaultValue={job?.location}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location_type">Calisma Sekli *</Label>
              <Select name="location_type" defaultValue={job?.location_type || "remote"}>
                <SelectTrigger>
                  <SelectValue placeholder="Calisma seklini secin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Uzaktan</SelectItem>
                  <SelectItem value="hybrid">Hibrit</SelectItem>
                  <SelectItem value="onsite">Ofiste</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="employment_type">Istihdam Turu *</Label>
              <Select name="employment_type" defaultValue={job?.employment_type || "full_time"}>
                <SelectTrigger>
                  <SelectValue placeholder="Tur secin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full_time">Tam Zamanli</SelectItem>
                  <SelectItem value="part_time">Yari Zamanli</SelectItem>
                  <SelectItem value="contract">Sozlesmeli</SelectItem>
                  <SelectItem value="internship">Staj</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience_level">Deneyim Seviyesi</Label>
              <Select name="experience_level" defaultValue={job?.experience_level || "mid"}>
                <SelectTrigger>
                  <SelectValue placeholder="Seviye secin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entry">Baslangic Seviye</SelectItem>
                  <SelectItem value="mid">Orta Seviye</SelectItem>
                  <SelectItem value="senior">Kidemli</SelectItem>
                  <SelectItem value="lead">Lider/Uzman</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Ucret</CardTitle>
          <CardDescription>Maas araligi (istege bagli ama tavsiye edilir)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="salary_min">Minimum Maas</Label>
              <Input
                id="salary_min"
                name="salary_min"
                type="number"
                placeholder="orn. 50000"
                defaultValue={job?.salary_min || ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salary_max">Maksimum Maas</Label>
              <Input
                id="salary_max"
                name="salary_max"
                type="number"
                placeholder="orn. 80000"
                defaultValue={job?.salary_max || ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salary_currency">Para Birimi</Label>
              <Select name="salary_currency" defaultValue={job?.salary_currency || "TRY"}>
                <SelectTrigger>
                  <SelectValue placeholder="Para birimi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TRY">TRY</SelectItem>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Beceriler</CardTitle>
          <CardDescription>Daha iyi gorunurluk icin ilgili becerileri ekleyin</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              placeholder="orn. PyTorch, TensorFlow, Python"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
            />
            <Button type="button" onClick={addSkill} variant="secondary">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Basvuru Ayarlari</CardTitle>
          <CardDescription>Adaylarin nasil basvuracagi</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="application_url">Harici Basvuru URL'si (istege bagli)</Label>
            <Input
              id="application_url"
              name="application_url"
              type="url"
              placeholder="https://sirketiniz.com/kariyer/basvur"
              defaultValue={job?.application_url}
            />
            <p className="text-xs text-muted-foreground">
              Platformumuz uzerinden basvuru almak icin bos birakin
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Durum</Label>
            <Select name="status" defaultValue={job?.status || "draft"}>
              <SelectTrigger>
                <SelectValue placeholder="Durum secin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Taslak</SelectItem>
                <SelectItem value="published">Yayinda</SelectItem>
                <SelectItem value="closed">Kapali</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-end">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Iptal
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Kaydediliyor...
            </>
          ) : job ? (
            "Isi Guncelle"
          ) : (
            "Is Olustur"
          )}
        </Button>
      </div>
    </form>
  );
}
