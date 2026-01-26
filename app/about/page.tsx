import { Metadata } from 'next'
import { BrainCircuit, Target, Users, Zap } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Hakkımızda | YZ Kariyer',
    description: 'Türkiye\'nin yapay zeka istihdam merkezi.',
}

export default function AboutPage() {
    return (
        <div className="container py-16 px-4 mx-auto">
            {/* Hero Section */}
            <div className="max-w-3xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-bold tracking-tight mb-6">Türkiye'nin Yapay Zeka İstihdam Merkezi</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    Yapayzekaisleri.dev, Türkiye'deki yapay zeka yeteneklerini ve vizyoner şirketleri bir araya getiren,
                    sektöre özel ilk ve tek kariyer platformudur.
                </p>
            </div>

            {/* Mission Section */}
            <div className="grid md:grid-cols-3 gap-8 mb-20">
                <div className="flex flex-col items-center text-center p-6 bg-muted/30 rounded-lg border">
                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <Target className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Misyonumuz</h3>
                    <p className="text-muted-foreground">
                        Türkiye'de yapay zeka ekosisteminin büyümesini hızlandırmak ve nitelikli yeteneklerin doğru fırsatlarla buluşmasını sağlamak.
                    </p>
                </div>
                <div className="flex flex-col items-center text-center p-6 bg-muted/30 rounded-lg border">
                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <Users className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Topluluğumuz</h3>
                    <p className="text-muted-foreground">
                        Veri bilimcileri, YZ mühendisleri, araştırmacılar ve bu alana ilgi duyan binlerce profesyonelden oluşan dinamik bir ağ.
                    </p>
                </div>
                <div className="flex flex-col items-center text-center p-6 bg-muted/30 rounded-lg border">
                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <Zap className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Vizyonumuz</h3>
                    <p className="text-muted-foreground">
                        Türkiye'yi küresel yapay zeka yarışında rekabetçi bir konuma taşıyacak insan kaynağı altyapısına katkıda bulunmak.
                    </p>
                </div>
            </div>

            {/* Story Section */}
            <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold mb-4">Hikayemiz</h2>
                <div className="prose dark:prose-invert max-w-none text-muted-foreground">
                    <p className="mb-4">
                        Yapay zeka teknolojilerinin baş döndürücü bir hızla geliştiği günümüzde, klasik kariyer platformlarının
                        bu alandaki özelleşmiş ihtiyaçları karşılamakta yetersiz kaldığını gördük.
                    </p>
                    <p className="mb-4">
                        "Machine Learning Engineer" ile "Data Scientist" arasındaki farkı; "Prompt Engineering"in
                        değerini veya "LLM" deneyiminin önemini gerçekten anlayan bir platforma ihtiyaç vardı.
                    </p>
                    <p>
                        İşte bu ihtiyaçtan yola çıkarak Yapayzekaisleri.dev'i kurduk. Amacımız sadece iş ilanı yayınlamak değil;
                        sektörün dilinden konuşan, adayların yetkinliklerini doğru yansıtabildiği ve şirketlerin aradığı
                        spesifik yeteneklere en kısa yoldan ulaşabildiği bir ekosistem yaratmaktır.
                    </p>
                </div>
            </div>
        </div>
    )
}
