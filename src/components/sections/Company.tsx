import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { CheckCircle, Users, Award, TrendingUp } from 'lucide-react'
import { SlideInLeft } from '@/components/animations/SlideInLeft'
import { SlideInRight } from '@/components/animations/SlideInRight'
import { FadeIn } from '@/components/animations/FadeIn'
import { StaggerAnimation } from '@/components/animations/StaggerAnimation'

export function Company() {
  const stats = [
    { icon: Users, value: "500+", label: "Clientes Atendidos" },
    { icon: Award, value: "20", label: "Anos de Experiência" },
    { icon: TrendingUp, value: "95%", label: "Taxa de Satisfação" },
  ]

  const features = [
    "Estratégias personalizadas para cada cliente",
    "Equipe especializada e certificada",
    "Resultados mensuráveis e comprovados",
    "Suporte 24/7 para todos os projetos",
    "Tecnologia de ponta e ferramentas atualizadas",
    "Relatórios detalhados e transparentes"
  ]

  return (
    <section className="py-16">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <SlideInLeft delay={0.2}>
            <div className="relative pt-8 pr-8">
              <div className="relative h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/images/gallery/about.jpg"
                  alt="Equipe da agência"
                  title="Equipe da agência"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute top-0 right-0">
                <Badge className="bg-primary text-primary-foreground px-6 py-3 text-lg font-semibold shadow-lg">
                  20 Anos de Experiência
                </Badge>
              </div>
            </div>
          </SlideInLeft>

          {/* Content */}
          <SlideInRight delay={0.4}>
            <div className="space-y-8">
              <FadeIn delay={0.6}>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Sobre Nossa Agência
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Somos uma agência de marketing digital com mais de 20 anos de experiência, 
                    especializada em transformar ideias em resultados concretos. Nossa missão é 
                    ajudar empresas de todos os tamanhos a crescer e se destacar no mercado digital.
                  </p>
                  <p className="text-muted-foreground">
                    Com uma equipe de profissionais altamente qualificados e certificados, 
                    oferecemos soluções personalizadas que atendem às necessidades específicas 
                    de cada cliente, sempre com foco em resultados mensuráveis e sustentáveis.
                  </p>
                </div>
              </FadeIn>

              {/* Features */}
              <StaggerAnimation selector=".feature-item" animation="fadeIn" stagger={0.1} delay={0.8}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div key={index} className="feature-item flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </StaggerAnimation>

              {/* Stats */}
              <StaggerAnimation selector=".stat-item" animation="scaleIn" stagger={0.2} delay={1.0}>
                <div className="grid grid-cols-3 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="stat-item text-center">
                      <div className="flex justify-center mb-2">
                        <stat.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </StaggerAnimation>

              <FadeIn delay={1.2}>
                <Button asChild size="lg">
                  <Link href="/sobre-nos">
                    Conheça Nossa História
                  </Link>
                </Button>
              </FadeIn>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  )
}
