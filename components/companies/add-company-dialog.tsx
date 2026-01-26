"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { PlusCircle, Loader2 } from "lucide-react"
import { createCompany } from "@/app/companies/actions"
import { toast } from "sonner"

export function AddCompanyDialog({ trigger }: { trigger?: React.ReactNode }) {
    const [open, setOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)

        const formData = new FormData(e.currentTarget)
        const result = await createCompany(formData)

        setIsLoading(false)

        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Girişiminiz başarıyla eklendi ve incelemeye alındı!")
            setOpen(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger || (
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Girişiminizi Ekleyin
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Girişiminizi Ekleyin</DialogTitle>
                    <DialogDescription>
                        Girişiminizin detaylarını aşağıya ekleyin. Kaydettikten sonra incelenip listeye eklenecektir.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Girişim Adı</Label>
                            <Input id="name" placeholder="Örn: Insider" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Kısa Açıklama</Label>
                            <Textarea id="description" placeholder="Girişiminiz ne yapıyor?" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="website">Web Sitesi</Label>
                            <Input id="website" placeholder="https://" type="url" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="location">Konum</Label>
                            <Input id="location" placeholder="Örn: İstanbul" required />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Kaydediliyor...
                                </>
                            ) : (
                                "Kaydet"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
