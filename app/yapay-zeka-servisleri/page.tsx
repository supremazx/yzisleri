import { Metadata } from 'next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  BrainCircuit, 
  MessageSquare, 
  Image, 
  Video, 
  Music, 
  Code, 
  FileText, 
  Search,
  Sparkles,
  ExternalLink,
  Zap,
  Crown
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Ücretsiz Yapay Zeka Servisleri | YZ Kariyer',
  description: 'En iyi ücretsiz yapay zeka araçları ve servisleri. Metin, görsel, video, kod ve daha fazlası.',
}

const aiServices = [
  {
    category: 'Metin ve Sohbet',
    icon: MessageSquare,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    services: [
      {
        name: 'ChatGPT',
        description: 'OpenAI tarafından geliştirilen güçlü dil modeli. Metin oluşturma, soru cevaplama ve daha fazlası.',
        url: 'https://chat.openai.com',
        isPremium: true,
        freeTier: 'GPT-3.5 ücretsiz, GPT-4 ücretli'
      },
      {
        name: 'Claude',
        description: 'Anthropic\'in geliştirdiği güvenli ve yardımsever yapay zeka asistanı.',
        url: 'https://claude.ai',
        isPremium: false,
        freeTier: 'Sınırlı ücretsiz kullanım'
      },
      {
        name: 'Google Gemini',
        description: 'Google\'ın çok modlu yapay zeka modeli. Metin, görüntü ve kod anlama yetenekleri.',
        url: 'https://gemini.google.com',
        isPremium: true,
        freeTier: 'Gemini ücretsiz, Pro ücretli'
      },
      {
        name: 'Perplexity AI',
        description: 'Yapay zeka destekli arama motoru. Kaynak göstererek sorularınızı yanıtlar.',
        url: 'https://www.perplexity.ai',
        isPremium: false,
        freeTier: 'Ücretsiz, Pro plan mevcut'
      },
    ]
  },
  {
    category: 'Görsel Oluşturma',
    icon: Image,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    services: [
      {
        name: 'DALL-E',
        description: 'OpenAI\'ın metin açıklamalarından görsel oluşturan yapay zeka modeli.',
        url: 'https://openai.com/dall-e',
        isPremium: true,
        freeTier: 'Sınırlı kredi ile ücretsiz başlangıç'
      },
      {
        name: 'Midjourney',
        description: 'Yüksek kaliteli sanatsal görseller oluşturan yapay zeka servisi.',
        url: 'https://www.midjourney.com',
        isPremium: true,
        freeTier: 'Deneme sürümü mevcut'
      },
      {
        name: 'Stable Diffusion',
        description: 'Açık kaynak yapay zeka görsel oluşturma modeli.',
        url: 'https://stability.ai',
        isPremium: false,
        freeTier: 'Tamamen ücretsiz ve açık kaynak'
      },
      {
        name: 'Leonardo AI',
        description: 'Oyun ve sanat için özel olarak tasarlanmış yapay zeka görsel oluşturucu.',
        url: 'https://leonardo.ai',
        isPremium: true,
        freeTier: 'Günlük ücretsiz kredi'
      },
    ]
  },
  {
    category: 'Video Oluşturma',
    icon: Video,
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    services: [
      {
        name: 'Runway',
        description: 'Yapay zeka ile video düzenleme ve oluşturma aracı.',
        url: 'https://runwayml.com',
        isPremium: true,
        freeTier: 'Sınırlı ücretsiz kullanım'
      },
      {
        name: 'Pika',
        description: 'Metin ve görsellerden video oluşturan yapay zeka platformu.',
        url: 'https://pika.art',
        isPremium: false,
        freeTier: 'Beta sürümü ücretsiz'
      },
      {
        name: 'HeyGen',
        description: 'Yapay zeka avatarları ile video oluşturma servisi.',
        url: 'https://www.heygen.com',
        isPremium: true,
        freeTier: 'Deneme kredisi mevcut'
      },
    ]
  },
  {
    category: 'Kod Geliştirme',
    icon: Code,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    services: [
      {
        name: 'GitHub Copilot',
        description: 'GitHub ve OpenAI tarafından geliştirilen yapay zeka kod asistanı.',
        url: 'https://github.com/features/copilot',
        isPremium: true,
        freeTier: 'Öğrenciler için ücretsiz'
      },
      {
        name: 'Cursor',
        description: 'Yapay zeka destekli kod editörü. Doğal dil ile kod yazma.',
        url: 'https://cursor.sh',
        isPremium: true,
        freeTier: 'Ücretsiz deneme sürümü'
      },
      {
        name: 'Tabnine',
        description: 'Kod tamamlama için yapay zeka asistanı. Birçok IDE ile uyumlu.',
        url: 'https://www.tabnine.com',
        isPremium: true,
        freeTier: 'Temel özellikler ücretsiz'
      },
      {
        name: 'Codeium',
        description: 'Ücretsiz yapay zeka kod tamamlama aracı.',
        url: 'https://codeium.com',
        isPremium: false,
        freeTier: 'Tamamen ücretsiz'
      },
    ]
  },
  {
    category: 'Müzik ve Ses',
    icon: Music,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    services: [
      {
        name: 'Suno AI',
        description: 'Metin açıklamalarından müzik oluşturan yapay zeka.',
        url: 'https://suno.ai',
        isPremium: true,
        freeTier: 'Günlük ücretsiz kredi'
      },
      {
        name: 'ElevenLabs',
        description: 'Gerçekçi sesli konuşma sentezleme ve klonlama.',
        url: 'https://elevenlabs.io',
        isPremium: true,
        freeTier: '10,000 karakter/ay ücretsiz'
      },
      {
        name: 'Mubert',
        description: 'Arka plan müziği için yapay zeka destekli müzik oluşturucu.',
        url: 'https://mubert.com',
        isPremium: true,
        freeTier: 'Ücretsiz plan mevcut'
      },
    ]
  },
  {
    category: 'Metin İşleme',
    icon: FileText,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    services: [
      {
        name: 'Notion AI',
        description: 'Notion içinde yapay zeka destekli yazma ve düzenleme.',
        url: 'https://www.notion.so/product/ai',
        isPremium: true,
        freeTier: 'Sınırlı deneme'
      },
      {
        name: 'Grammarly',
        description: 'Yapay zeka destekli yazım ve dilbilgisi kontrol aracı.',
        url: 'https://www.grammarly.com',
        isPremium: true,
        freeTier: 'Temel özellikler ücretsiz'
      },
      {
        name: 'QuillBot',
        description: 'Metin yeniden yazma ve özetleme aracı.',
        url: 'https://quillbot.com',
        isPremium: true,
        freeTier: 'Sınırlı ücretsiz kullanım'
      },
      {
        name: 'Copy.ai',
        description: 'Pazarlama ve içerik yazımı için yapay zeka asistanı.',
        url: 'https://www.copy.ai',
        isPremium: true,
        freeTier: 'Ücretsiz plan mevcut'
      },
    ]
  },
]

export default function YapayZekaServisleriPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 py-16 md:py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              Ücretsiz Yapay Zeka Araçları
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              En İyi <span className="text-primary">Ücretsiz YZ</span> Servisleri
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Metin oluşturmadan görsel tasarıma, kod yazmadan müzik üretimine kadar 
              tüm ihtiyaçlarınız için en iyi ücretsiz yapay zeka araçlarını keşfedin.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="space-y-12">
          {aiServices.map((category) => {
            const IconComponent = category.icon
            return (
              <div key={category.category} className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className={`h-12 w-12 ${category.bgColor} rounded-lg flex items-center justify-center`}>
                    <IconComponent className={`h-6 w-6 ${category.color}`} />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight">{category.category}</h2>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service) => (
                    <Card key={service.name} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">
                            {service.name}
                          </CardTitle>
                          {service.isPremium && (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Crown className="h-3 w-3" />
                              Premium
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-sm leading-relaxed">
                          {service.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Zap className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{service.freeTier}</span>
                          </div>
                          <Button 
                            variant="outline" 
                            className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                            asChild
                          >
                            <a href={service.url} target="_blank" rel="noopener noreferrer">
                              Servisi Ziyaret Et
                              <ExternalLink className="ml-2 h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Info Section */}
      <section className="border-t border-border py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <BrainCircuit className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Ücretsiz Başlayın</h2>
            <p className="text-muted-foreground leading-relaxed">
              Bu servislerin çoğu ücretsiz kullanım seçenekleri sunmaktadır. Bazıları sınırlı kredi, 
              bazıları ise temel özelliklere ücretsiz erişim sağlar. İhtiyaçlarınıza en uygun olanı 
              seçerek hemen yapay zeka dünyasına adım atabilirsiniz.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
