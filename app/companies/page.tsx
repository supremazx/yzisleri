import { Metadata } from 'next'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { PlusCircle, Building2, Globe, MapPin, ExternalLink } from 'lucide-react'
import { AddCompanyDialog } from "@/components/companies/add-company-dialog"
import { createClient } from "@/lib/supabase/server"
import { getCompanies } from "./actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
    title: 'Türk YZ Girişimleri | Yapayzekaisleri.dev',
    description: 'Türkiye\'nin önde gelen yapay zeka girişimlerini keşfedin.',
}

export default async function CompaniesPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const companies = await getCompanies();

    const addCompanyTrigger = (variant: "default" | "outline" = "default") => (
        <Button variant={variant}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Girişiminizi Ekleyin
        </Button>
    );

    return (
        <div className="container py-10 px-4 mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 text-center md:text-left">
                <div className="flex flex-col gap-2">
                    <h1 className="text-4xl font-bold tracking-tight">Türk YZ Girişimleri</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl">
                        Türkiye'nin teknoloji ekosistemine yön veren yapay zeka girişimleri.
                    </p>
                </div>
                {user ? (
                    <AddCompanyDialog trigger={addCompanyTrigger()} />
                ) : (
                    <Button asChild>
                        <Link href="/auth/login?next=/companies">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Girişiminizi Ekleyin
                        </Link>
                    </Button>
                )}
            </div>

            {companies && companies.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {companies.map((company) => (
                        <Card key={company.id} className="group border-border/50 hover:border-primary/50 hover:shadow-md transition-all">
                            <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                    <Building2 className="h-6 w-6 text-primary" />
                                </div>
                                <div className="space-y-1 overflow-hidden">
                                    <CardTitle className="text-xl truncate">{company.name}</CardTitle>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <MapPin className="h-3 w-3" />
                                        {company.location || "Türkiye"}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <CardDescription className="line-clamp-3 h-[60px]">
                                    {company.description}
                                </CardDescription>
                                <div className="flex items-center justify-between pt-2">
                                    <a
                                        href={company.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-medium text-primary flex items-center gap-1 hover:underline"
                                    >
                                        <Globe className="h-4 w-4" />
                                        Web Sitesi
                                        <ExternalLink className="h-3 w-3 inline ml-0.5" />
                                    </a>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-24 border rounded-lg bg-muted/10 border-dashed">
                    <div className="bg-background p-4 rounded-full mb-4 shadow-sm">
                        <PlusCircle className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Henüz girişim listelenmedi</h3>
                    <p className="text-muted-foreground mb-6 text-center max-w-md mx-auto">
                        Bu alanda Türkiye'nin önde gelen yapay zeka girişimleri listelenecektir. İlk girişimi ekleyen siz olun.
                    </p>
                    {user ? (
                        <AddCompanyDialog trigger={addCompanyTrigger("outline")} />
                    ) : (
                        <Button variant="outline" asChild>
                            <Link href="/auth/login?next=/companies">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Girişiminizi Ekleyin
                            </Link>
                        </Button>
                    )}
                </div>
            )}
        </div>
    )
}
