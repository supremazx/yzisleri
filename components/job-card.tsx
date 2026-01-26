"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, DollarSign, Building2, Bookmark, BookmarkCheck } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

interface Job {
  id: string;
  title: string;
  company: string;
  slug: string; // Added slug
  location: string;
  location_type: "remote" | "hybrid" | "onsite";
  employment_type: "full_time" | "part_time" | "contract" | "internship";
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  skills: string[];
  created_at: string;
  is_saved?: boolean;
}

interface JobCardProps {
  job: Job;
  onSave?: (jobId: string) => void;
  showSaveButton?: boolean;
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

export function JobCard({ job, onSave, showSaveButton = true }: JobCardProps) {
  const salary = formatSalary(job.salary_min, job.salary_max, job.salary_currency);
  const postedAgo = formatDistanceToNow(new Date(job.created_at), { addSuffix: true, locale: tr });

  // Use slug if available, otherwise fallback to id (for backward compatibility if needed)
  const jobLink = `/isler/${job.slug || job.id}`;

  return (
    <Card className="group border-border/60 hover:border-primary/30 hover:shadow-md transition-all duration-200">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm">
                {job.company.substring(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <Link
                  href={jobLink}
                  className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-1"
                >
                  {job.title}
                </Link>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5" />
                  <span className="line-clamp-1">{job.company}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-3">
              <div className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                <span>{job.location}</span>
              </div>
              {salary && (
                <div className="flex items-center gap-1">
                  <DollarSign className="h-3.5 w-3.5" />
                  <span>{salary}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{postedAgo}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-xs">
                {locationTypeLabels[job.location_type]}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {employmentTypeLabels[job.employment_type]}
              </Badge>
              {job.skills?.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="outline" className="text-xs bg-primary/5 border-primary/20 text-primary">
                  {skill}
                </Badge>
              ))}
              {job.skills?.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{job.skills.length - 3} daha
                </Badge>
              )}
            </div>
          </div>

          {showSaveButton && onSave && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 flex-shrink-0"
              onClick={(e) => {
                e.preventDefault();
                onSave(job.id);
              }}
            >
              {job.is_saved ? (
                <BookmarkCheck className="h-4 w-4 text-primary" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
