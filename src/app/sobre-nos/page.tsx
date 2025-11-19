import type { Metadata } from 'next'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { HeroWithActions } from '@/components/sections/Hero'
import { BusinessCTA } from '@/components/sections/BusinessCTA'
import { CheckCircle, Users, Award, TrendingUp, Target, Lightbulb } from 'lucide-react'
import { generateMetadata as generateSEOMetadata, getHeroData } from '@/lib/seo-config.js'

export const metadata: Metadata = generateSEOMetadata('/sobre-nos')

// Obtém os dados do hero da configuração
const heroData = getHeroData('/sobre-nos')

export default function SobreNosPage() {
  const stats = [
    { icon: Users, value: "500+", label: "Clientes Atendidos" },
    { icon: Award, value: "20", label: "Anos de Experiência" },
    { icon: TrendingUp, value: "95%", label: "Taxa de Satisfação" },
    { icon: Target, value: "1000+", label: "Projetos Concluídos" },
  ]

  const values = [
    {
      icon: Lightbulb,
      title: "Inovação",
      description: "Sempre buscamos as melhores tecnologias e estratégias para nossos clientes."
    },
    {
      icon: Users,
      title: "Colaboração",
      description: "Trabalhamos em parceria com nossos clientes para alcançar os melhores resultados."
    },
    {
      icon: Award,
      title: "Excelência",
      description: "Comprometidos com a qualidade e excelência em todos os nossos projetos."
    },
    {
      icon: Target,
      title: "Resultados",
      description: "Focamos em entregar resultados mensuráveis e sustentáveis para o seu negócio."
    }
  ]

  return (
    <div className="min-h-screen">
      <HeroWithActions 
        badge="Sobre Nós"
        title={(heroData as any).title}
        subtitle={(heroData as any).subtitle}
        primaryAction={{
          label: "Fale Conosco",
          href: "/contato"
        }}
      />

      {/* Stats Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-12 w-12 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Nossa História
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Fundada em 2003, nossa agência nasceu com a missão de democratizar o acesso 
                  ao marketing digital de qualidade. Começamos como uma pequena equipe de 
                  profissionais apaixonados por tecnologia e marketing.
                </p>
                <p>
                  Ao longo dos anos, crescemos e nos especializamos em diferentes áreas do 
                  marketing digital, sempre mantendo o foco na inovação e na entrega de 
                  resultados excepcionais para nossos clientes.
                </p>
                <p>
                  Hoje, somos uma das principais agências do mercado, com uma equipe de mais 
                  de 50 profissionais especializados e centenas de projetos de sucesso em 
                  nosso portfólio.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/gallery/about.jpg"
                alt="Nossa equipe"
                title="Nossa equipe"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossos Valores
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Os princípios que guiam nosso trabalho e nossa relação com clientes e parceiros
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <value.icon className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossa Equipe
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Profissionais especializados e apaixonados por transformar negócios através do marketing digital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="relative h-48 w-full mb-4">
                  <Image
                    src="/images/gallery/about.jpg"
                    alt="CEO"
                    title="João Silva - CEO & Fundador"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <CardTitle>João Silva</CardTitle>
                <CardDescription>CEO & Fundador</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Mais de 20 anos de experiência em marketing digital e estratégias de crescimento.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="relative h-48 w-full mb-4">
                  <Image
                    src="/images/gallery/about.jpg"
                    alt="Diretora de Marketing"
                    title="Maria Santos - Diretora de Marketing"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <CardTitle>Maria Santos</CardTitle>
                <CardDescription>Diretora de Marketing</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Especialista em estratégias digitais e gestão de equipes de alta performance.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="relative h-48 w-full mb-4">
                  <Image
                    src="/images/gallery/about.jpg"
                    alt="Diretor Técnico"
                    title="Carlos Oliveira - Diretor Técnico"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <CardTitle>Carlos Oliveira</CardTitle>
                <CardDescription>Diretor Técnico</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Líder em desenvolvimento web e soluções tecnológicas inovadoras.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <BusinessCTA />
    </div>
  )
}
