import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Hero } from '@/components/sections/Hero'
import { BusinessCTA } from '@/components/sections/BusinessCTA'
import { products } from '@/data/products'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { getHeroData } from '@/lib/seo-config.js'

export default function ProdutosPage() {
  const heroData = getHeroData('/produtos')
  
  return (
    <div className="min-h-screen">
      <Hero 
        badge="Nossos Produtos"
        title={(heroData as any).title}
        subtitle={(heroData as any).subtitle}
      />

      {/* Products Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link key={product.id} href={`/produtos/${product.slug}`} className="h-full block group">
                <Card className="h-full flex flex-col hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                    <Image
                      src={product.image}
                      alt={product.title}
                      title={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300 rounded-t-lg"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{product.title}</CardTitle>
                    <CardDescription className="text-base">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ul className="space-y-2 flex-1">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-sm">
                          <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="mt-auto pt-4">
                    <div className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md text-center font-medium group-hover:bg-primary/90 transition-colors flex items-center justify-center">
                      Saiba Mais
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Como Trabalhamos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nossa metodologia comprovada garante resultados eficazes para seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Análise</h3>
              <p className="text-sm text-muted-foreground">
                Analisamos seu negócio e definimos objetivos claros
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Estratégia</h3>
              <p className="text-sm text-muted-foreground">
                Desenvolvemos estratégias personalizadas para seu mercado
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Execução</h3>
              <p className="text-sm text-muted-foreground">
                Implementamos as soluções com foco em resultados
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold mb-2">Otimização</h3>
              <p className="text-sm text-muted-foreground">
                Monitoramos e otimizamos continuamente os resultados
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <BusinessCTA
        title="Pronto para Começar?"
        subtitle="Entre em contato conosco e receba uma proposta personalizada para seu negócio."
        secondaryAction={{
          label: "Conheça Nossa História",
          href: "/sobre-nos"
        }}
      />
    </div>
  )
}
