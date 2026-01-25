"use client";

import React from "react"

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useState, useTransition } from "react";

export function JobFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState(searchParams.get("search") || "");

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newSearchParams = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(params)) {
        if (value === null || value === "" || value === "all") {
          newSearchParams.delete(key);
        } else {
          newSearchParams.set(key, value);
        }
      }

      return newSearchParams.toString();
    },
    [searchParams]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(() => {
      router.push(`/jobs?${createQueryString({ search })}`);
    });
  };

  const handleFilterChange = (key: string, value: string) => {
    startTransition(() => {
      router.push(`/jobs?${createQueryString({ [key]: value })}`);
    });
  };

  const clearFilters = () => {
    setSearch("");
    startTransition(() => {
      router.push("/jobs");
    });
  };

  const hasFilters = searchParams.toString() !== "";

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Is, beceri veya sirket ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button type="submit" disabled={isPending}>
          Ara
        </Button>
      </form>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <SlidersHorizontal className="h-4 w-4" />
          <span>Filtreler:</span>
        </div>

        <Select
          value={searchParams.get("location_type") || "all"}
          onValueChange={(value) => handleFilterChange("location_type", value)}
        >
          <SelectTrigger className="w-[140px] h-9">
            <SelectValue placeholder="Konum" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tum Konumlar</SelectItem>
            <SelectItem value="remote">Uzaktan</SelectItem>
            <SelectItem value="hybrid">Hibrit</SelectItem>
            <SelectItem value="onsite">Ofiste</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={searchParams.get("employment_type") || "all"}
          onValueChange={(value) => handleFilterChange("employment_type", value)}
        >
          <SelectTrigger className="w-[140px] h-9">
            <SelectValue placeholder="Is Turu" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tum Turler</SelectItem>
            <SelectItem value="full_time">Tam Zamanli</SelectItem>
            <SelectItem value="part_time">Yari Zamanli</SelectItem>
            <SelectItem value="contract">Sozlesmeli</SelectItem>
            <SelectItem value="internship">Staj</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={searchParams.get("experience") || "all"}
          onValueChange={(value) => handleFilterChange("experience", value)}
        >
          <SelectTrigger className="w-[150px] h-9">
            <SelectValue placeholder="Deneyim" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tum Seviyeler</SelectItem>
            <SelectItem value="entry">Baslangic Seviye</SelectItem>
            <SelectItem value="mid">Orta Seviye</SelectItem>
            <SelectItem value="senior">Kidemli</SelectItem>
            <SelectItem value="lead">Lider/Uzman</SelectItem>
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-9">
            <X className="h-4 w-4 mr-1" />
            Temizle
          </Button>
        )}
      </div>
    </div>
  );
}
