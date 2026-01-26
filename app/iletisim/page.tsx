import { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MessageSquare, MapPin } from "lucide-react"

export const metadata: Metadata = {
    title: 'İletişim | Yapayzekaisleri.dev',
    description: 'Bizimle iletişime geçin.',
}

export default function ContactPage() {
    return (
        <div className="container py-20 px-4 mx-auto max-w-4xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight mb-4">İletişim</h1>
                <p className="text-muted-foreground text-lg mb-8">
                    Her türlü öneri, görüş ve eleştirileriniz için aşağıdaki e-postamızdan iletişime geçebilirsiniz:
                </p>
                <div className="mb-12">
                    <a
                        href="mailto:info@yapayzekaisleri.dev"
                        className="text-3xl md:text-5xl font-extrabold text-primary hover:opacity-80 transition-all break-all"
                    >
                        info@yapayzekaisleri.dev
                    </a>
                </div>
            </div>

            <div className="flex justify-center">
                <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow max-w-sm w-full">
                    <CardHeader className="text-center items-center">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                            <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-xl">E-posta</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center text-muted-foreground">
                        <a href="mailto:info@yapayzekaisleri.dev" className="hover:text-primary transition-colors">
                            info@yapayzekaisleri.dev
                        </a>
                    </CardContent>
                </Card>
            </div>

            <div className="mt-20 p-8 border rounded-2xl bg-muted/30 text-center">
                <h2 className="text-2xl font-bold mb-4">Topluluğumuza Katılın</h2>
                <p className="text-muted-foreground mb-6">
                    Yapay zeka dünyasındaki son gelişmelerden haberdar olmak için bültenimize abone olun.
                </p>
                {/* Simple placeholder for newsletter if needed, but for now just text */}
            </div>
        </div>
    )
}
