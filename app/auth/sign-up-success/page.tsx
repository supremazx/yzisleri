import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Mail, CheckCircle2 } from "lucide-react";

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2 mb-2">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">YZ Kariyer</span>
          </Link>
        </div>

        <Card className="border-border/50 shadow-lg">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <CardTitle className="text-2xl">E-postanizi kontrol edin</CardTitle>
            <CardDescription className="text-base">
              {"Size bir onay baglantisi gonderdik"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-border">
              <Mail className="h-5 w-5 text-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Hesabinizi dogrulamak ve kaydınızı tamamlamak icin e-postanizdaki baglantiya tiklayin.
              </p>
            </div>

            <div className="text-center space-y-3">
              <p className="text-sm text-muted-foreground">
                {"E-postayi almadınız mı? Spam klasorunu kontrol edin veya"}
              </p>
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/auth/sign-up">Tekrar kayit olmayi deneyin</Link>
              </Button>
            </div>

            <div className="pt-4 border-t border-border text-center">
              <Link href="/auth/login" className="text-sm text-primary hover:underline">
                Giris sayfasina don
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
