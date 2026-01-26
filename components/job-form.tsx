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
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface JobFormProps {
  job?: {
    id: string;
    title: string;
    company: string;
    description: string;
    location: string;
    location_type: string;
    employment_type: string;
    category: string;
    is_active: boolean;
    slug?: string;
  };
  userId: string;
}

export function JobForm({ job, userId }: JobFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    // Generate slug from title with Turkish character normalization
    const generateSlug = (title: string) => {
      // Turkish character mapping
      const turkishMap: { [key: string]: string } = {
        'ç': 'c', 'Ç': 'C',
        'ğ': 'g', 'Ğ': 'G',
        'ı': 'i', 'İ': 'I',
        'ö': 'o', 'Ö': 'O',
        'ş': 's', 'Ş': 'S',
        'ü': 'u', 'Ü': 'U'
      };

      // Replace Turkish characters
      let normalized = title;
      Object.keys(turkishMap).forEach(char => {
        normalized = normalized.replace(new RegExp(char, 'g'), turkishMap[char]);
      });

      const base = normalized
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      // Fallback to 'ilan' if base is empty
      const finalBase = base || 'ilan';
      const uniqueSuffix = Math.random().toString(36).substring(2, 8);
      return `${finalBase}-${uniqueSuffix}`;
    };

    const jobData = {
      employer_id: userId,
      title: formData.get("title") as string,
      slug: job?.slug || generateSlug(formData.get("title") as string),
      company: formData.get("company") as string,
      description: formData.get("description") as string,
      location: formData.get("location") as string,
      location_type: formData.get("location_type") as string,
      employment_type: formData.get("employment_type") as string,
      category: formData.get("category") as string,
      is_active: formData.get("is_active") === "true",
      // Set defaults for optional fields
      requirements: [],
      benefits: [],
      skills_required: [],
      salary_min: null,
      salary_max: null,
      salary_currency: "TRY",
      experience_level: "mid",
      application_url: "",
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

      router.push("/panel/isler");
      router.refresh();
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : "İş kaydedilemedi");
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
          <CardTitle>İş İlanı Bilgileri</CardTitle>
          <CardDescription>Temel bilgileri girin</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">İş Unvanı *</Label>
            <Input
              id="title"
              name="title"
              placeholder="orn. Grafik Tasarımcı"
              defaultValue={job?.title}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Şirket Adı *</Label>
            <Input
              id="company"
              name="company"
              placeholder="orn. Acme Inc."
              defaultValue={job?.company}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Kategori *</Label>
            <Select name="category" defaultValue={job?.category || "gorsel"} required>
              <SelectTrigger>
                <SelectValue placeholder="Kategori seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gorsel">Görsel</SelectItem>
                <SelectItem value="teknik">Teknik</SelectItem>
                <SelectItem value="metin">Metin</SelectItem>
                <SelectItem value="hesap">Hesap</SelectItem>
                <SelectItem value="ses">Ses</SelectItem>
                <SelectItem value="diger">Diğer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">İş Tanımı *</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="İş hakkında detaylı bilgi verin..."
              rows={6}
              defaultValue={job?.description}
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Konum *</Label>
              <Input
                id="location"
                name="location"
                placeholder="orn. İstanbul, Türkiye"
                defaultValue={job?.location}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location_type">Çalışma Şekli *</Label>
              <Select name="location_type" defaultValue={job?.location_type || "remote"}>
                <SelectTrigger>
                  <SelectValue placeholder="Çalışma şeklini seçin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Uzaktan</SelectItem>
                  <SelectItem value="hybrid">Hibrit</SelectItem>
                  <SelectItem value="onsite">Ofiste</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="employment_type">İstihdam Türü *</Label>
            <Select name="employment_type" defaultValue={job?.employment_type || "full-time"}>
              <SelectTrigger>
                <SelectValue placeholder="Tür seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full-time">Tam Zamanlı</SelectItem>
                <SelectItem value="part-time">Yarı Zamanlı</SelectItem>
                <SelectItem value="contract">Sözleşmeli</SelectItem>
                <SelectItem value="internship">Staj</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="is_active">Durum *</Label>
            <Select name="is_active" defaultValue={job?.is_active ? "true" : "false"}>
              <SelectTrigger>
                <SelectValue placeholder="Durum seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="false">Taslak (Pasif)</SelectItem>
                <SelectItem value="true">Yayında (Aktif)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-end">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          İptal
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Kaydediliyor...
            </>
          ) : job ? (
            "İşi Güncelle"
          ) : (
            "İş Oluştur"
          )}
        </Button>
      </div>
    </form>
  );
}
