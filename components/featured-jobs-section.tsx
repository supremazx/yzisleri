"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { JobCard } from "@/components/job-card";
import { TrendingUp } from "lucide-react";

interface Job {
    id: string;
    title: string;
    company: string;
    slug: string;
    location: string;
    location_type: "remote" | "hybrid" | "onsite";
    employment_type: "full_time" | "part_time" | "contract" | "internship";
    salary_min: number | null;
    salary_max: number | null;
    salary_currency: string;
    skills: string[];
    created_at: string;
    category: string;
}

interface FeaturedJobsSectionProps {
    jobs: Job[];
}

const categories = [
    { value: "all", label: "Hepsi" },
    { value: "gorsel", label: "Görsel" },
    { value: "teknik", label: "Teknik" },
    { value: "metin", label: "Metin" },
    { value: "hesap", label: "Hesap" },
    { value: "ses", label: "Ses" },
    { value: "diger", label: "Diğer" },
];

export function FeaturedJobsSection({ jobs }: FeaturedJobsSectionProps) {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredJobs = selectedCategory === "all"
        ? jobs
        : jobs.filter(job => job.category === selectedCategory);

    return (
        <>
            {/* Categories */}
            <section className="py-12 border-b border-border/50 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-center gap-2 mb-8">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <h2 className="text-lg font-semibold">Popüler Pozisyonlar</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map((category) => (
                            <Badge
                                key={category.value}
                                variant="outline"
                                className={`px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-pointer ${selectedCategory === category.value
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : ""
                                    }`}
                                onClick={() => setSelectedCategory(category.value)}
                            >
                                {category.label}
                            </Badge>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Jobs */}
            <section className="py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold mb-2">
                                {selectedCategory === "all" ? "Son YZ İşleri" : `${categories.find(c => c.value === selectedCategory)?.label} İşleri`}
                            </h2>
                            <p className="text-muted-foreground">
                                {filteredJobs.length} iş ilanı bulundu
                            </p>
                        </div>
                    </div>

                    {filteredJobs && filteredJobs.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2">
                            {filteredJobs.map((job) => (
                                <JobCard key={job.id} job={job} showSaveButton={false} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed border-border">
                            <h3 className="text-lg font-semibold mb-2">Bu kategoride iş ilanı yok</h3>
                            <p className="text-muted-foreground">Başka bir kategori seçin veya daha sonra tekrar kontrol edin</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
