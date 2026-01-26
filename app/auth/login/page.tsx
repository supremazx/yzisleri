"use client";

import { useState, useEffect, Suspense } from "react"; // Suspense eklendi
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { signIn } from "../actions";
import { GoogleSignInButton } from "@/components/google-signin-button";
import { BrainCircuit, Loader2 } from "lucide-react";

// 1. MANTIK VE ARAYÜZÜ BU İÇ BİLEŞENE ALIYORUZ
function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  // useRouter tanımlı ama kullanılmıyor, gerekirse kalabilir
  const router = useRouter(); 
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/panel";

  useEffect(() => {
    const errorMsg = searchParams.get("error");
    if (errorMsg) {
      setError(errorMsg);
    }
  }, [searchParams]);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setError(null);

    const result = await signIn(formData);

    if (result?.error) {
      setError(result.error);
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col items-center mb-8">
        <Link href="/" className="flex items-center gap-2 mb-2">
          <BrainCircuit className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">Yapayzekaisleri.dev | Bir takım işler...</span>
        </Link>
        <p className="text-muted-foreground text-sm">Geleceğin iş dünyasına tekrar hoş geldiniz</p>
      </div>

      <Card className="border-border/50 shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">Giriş Yap</CardTitle>
          <CardDescription className="text-center">
            Hesabınıza erişmek için bilgilerinizi girin
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <GoogleSignInButton text="Google ile Giriş Yap" next={next} />
          </div>

          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">veya e-posta ile</span>
            </div>
          </div>

          <form action={handleSubmit} className="space-y-4">
            <input type="hidden" name="next" value={next} />
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-md">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">E-posta</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="siz@ornek.com"
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Şifre</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Şifrenizi girin"
                required
                disabled={isLoading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Giriş yapılıyor...
                </>
              ) : (
                "Giriş Yap"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">{"Hesabınız yok mu? "}</span>
            <Link href="/auth/sign-up" className="text-primary hover:underline font-medium">
              Kayıt Ol
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// 2. ANA SAYFA BİLEŞENİ ARTIK SADECE SUSPENSE WRAPPER GÖREVİ GÖRÜYOR
export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
       {/* Suspense: Next.js build sırasında useSearchParams parametrelerini beklerken
          sayfanın patlamasını engeller. 
       */}
      <Suspense fallback={<div className="flex items-center gap-2"><Loader2 className="animate-spin" /> Yükleniyor...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
