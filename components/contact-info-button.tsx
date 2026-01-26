"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Mail, Phone, ExternalLink } from "lucide-react";

interface ContactInfoButtonProps {
    company: string;
    contactEmail?: string;
    contactPhone?: string;
}

export function ContactInfoButton({ company, contactEmail, contactPhone }: ContactInfoButtonProps) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="w-full" size="lg">
                    <Mail className="mr-2 h-4 w-4" />
                    İletişim Bilgilerini Görüntüle
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{company} İletişim Bilgileri</DialogTitle>
                    <DialogDescription>
                        Bu iş ilanı için başvuru yapmak üzere aşağıdaki iletişim bilgilerini kullanabilirsiniz.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    {contactEmail && (
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                            <div className="flex-1">
                                <p className="text-sm font-medium">E-posta</p>
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="text-sm text-primary hover:underline"
                                >
                                    {contactEmail}
                                </a>
                            </div>
                        </div>
                    )}
                    {contactPhone && (
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                            <Phone className="h-5 w-5 text-muted-foreground" />
                            <div className="flex-1">
                                <p className="text-sm font-medium">Telefon</p>
                                <a
                                    href={`tel:${contactPhone}`}
                                    className="text-sm text-primary hover:underline"
                                >
                                    {contactPhone}
                                </a>
                            </div>
                        </div>
                    )}
                    {!contactEmail && !contactPhone && (
                        <p className="text-sm text-muted-foreground text-center py-4">
                            İletişim bilgisi bulunmamaktadır. Lütfen şirket profili sayfasını ziyaret edin.
                        </p>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
