"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Trash, CheckCircle, XCircle, ExternalLink, Pencil } from "lucide-react";
import { toast } from "sonner";
import { toggleCompanyStatus, deleteCompany } from "@/app/admin/companies/actions";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface AdminCompanyActionsProps {
    company: {
        id: string;
        name: string;
        is_active: boolean;
        website: string;
    };
}

export function AdminCompanyActions({ company }: AdminCompanyActionsProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [isActive, setIsActive] = useState(company.is_active);

    const handleToggleStatus = async () => {
        setIsLoading(true);
        const result = await toggleCompanyStatus(company.id, isActive);
        setIsLoading(false);

        if (result.error) {
            toast.error(result.error);
        } else {
            const newStatus = !isActive;
            setIsActive(newStatus);
            toast.success(newStatus ? "Girişim onaylandı" : "Girişim pasifleştirildi");
        }
    };

    const handleDelete = async () => {
        setIsLoading(true);
        const result = await deleteCompany(company.id);
        setIsLoading(false);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Girişim silindi");
            setShowDeleteDialog(false);
        }
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0" disabled={isLoading}>
                        <span className="sr-only">Menüyü aç</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>İşlemler</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => window.open(company.website, "_blank")}>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Siteye Git
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleToggleStatus}>
                        {isActive ? (
                            <>
                                <XCircle className="mr-2 h-4 w-4 text-destructive" />
                                Pasifleştir
                            </>
                        ) : (
                            <>
                                <CheckCircle className="mr-2 h-4 w-4 text-success" />
                                Onayla
                            </>
                        )}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-destructive">
                        <Trash className="mr-2 h-4 w-4" />
                        Sil
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Emin misiniz?</AlertDialogTitle>
                        <AlertDialogDescription>
                            "{company.name}" girişimini silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>İptal</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Sil
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
