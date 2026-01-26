"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { MoreHorizontal, Mail, UserCircle, Pencil, Trash2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { updateUser, deleteUser, toggleUserStatus } from "@/app/admin/actions";
import { toast } from "sonner";
import { Ban, CheckCircle2 } from "lucide-react";

interface Profile {
    id: string;
    full_name: string | null;
    email: string | null;
    role: string | null;
    is_active: boolean | null;
}

export function AdminUserActions({ profile }: { profile: Profile }) {
    const [showEditDialog, setShowEditDialog] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [fullName, setFullName] = useState(profile.full_name || "");
    const [role, setRole] = useState(profile.role || "job_seeker");
    // Initialize isActive state from profile prop, defaulting to true if null (assume active)
    const [isActive, setIsActive] = useState(profile.is_active !== false);
    const router = useRouter();

    async function handleToggleStatus() {
        setIsLoading(true);
        // Pass current state to toggle
        const result = await toggleUserStatus(profile.id, isActive);
        setIsLoading(false);

        if (result.error) {
            toast.error("İşlem başarısız: " + result.error);
        } else {
            const newStatus = !isActive;
            setIsActive(newStatus); // Update local state immediately
            toast.success(newStatus ? "Kullanıcı aktifleştirildi" : "Kullanıcı pasifleştirildi");
            router.refresh();
        }
    }

    async function handleUpdate() {
        setIsLoading(true);
        const result = await updateUser(profile.id, { full_name: fullName, role });
        setIsLoading(false);

        if (result.error) {
            toast.error("Guncelleme basarisiz: " + result.error);
        } else {
            toast.success("Kullanici guncellendi");
            setShowEditDialog(false);
            router.refresh();
        }
    }

    async function handleDelete() {
        setIsLoading(true);
        const result = await deleteUser(profile.id);
        setIsLoading(false);

        if (result.error) {
            toast.error("Silme basarisiz: " + result.error);
        } else {
            toast.success("Kullanici silindi");
            setShowDeleteDialog(false);
            router.refresh();
        }
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => {
                        // For now link to general profile or admin specific view if exists
                        // Or maybe just show a toast that feature in progress
                        router.push(`/panel/profile`); // Placeholder
                    }}>
                        <UserCircle className="mr-2 h-4 w-4" />
                        Profili Gör
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <a href={`mailto:${profile.email}`}>
                            <Mail className="mr-2 h-4 w-4" />
                            E-posta Gönder
                        </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setShowEditDialog(true)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Düzenle
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={handleToggleStatus}
                        className={isActive ? "text-warning" : "text-success"}
                    >
                        {isActive ? (
                            <>
                                <Ban className="mr-2 h-4 w-4" />
                                Pasifleştir
                            </>
                        ) : (
                            <>
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Aktifleştir
                            </>
                        )}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => setShowDeleteDialog(true)}
                        className="text-destructive focus:text-destructive"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Sil
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Edit Dialog */}
            <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Kullanıcıyı Düzenle</DialogTitle>
                        <DialogDescription>
                            Kullanıcı bilgilerini güncelleyin.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Ad Soyad
                            </Label>
                            <Input
                                id="name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="role" className="text-right">
                                Rol
                            </Label>
                            <Select value={role} onValueChange={setRole}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Rol seçin" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="job_seeker">İş Arayan</SelectItem>
                                    <SelectItem value="employer">İşveren</SelectItem>
                                    <SelectItem value="admin">Yönetici</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowEditDialog(false)} disabled={isLoading}>Iptal</Button>
                        <Button onClick={handleUpdate} disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Kaydet
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Dialog */}
            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Emin misiniz?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bu işlem geri alınamaz. Kullanıcı kalıcı olarak silinecektir.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isLoading}>Vazgeç</AlertDialogCancel>
                        <AlertDialogAction onClick={(e) => {
                            e.preventDefault();
                            handleDelete();
                        }} disabled={isLoading} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Sil
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
