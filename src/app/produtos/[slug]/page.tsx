import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BusinessCTA } from '@/components/sections/BusinessCTA'
import { products } from '@/data/products'
import { CheckCircle, ArrowLeft, Star, Users, Award, TrendingUp } from 'lucide-react'
import { generateMetadata as generateSEOMetadata, getSEOConfig } from '@/lib/seo-config.js'
import { siteConfig } from '@/lib/site-config.js'

interface ProductPageProps {
  params: {
    slug: string
  }
}

// Função para gerar metadados dinâmicos baseados no produto
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = products.find(p => p.slug === params.slug)
  
  if (!product) {
    return generateSEOMetadata('/produtos')
  }
  
  const defaultSEOConfig = getSEOConfig('/produtos') as any
  const customConfig = {
    title: `${product.title} - ${siteConfig.name || 'Sua Empresa'}`,
    description: product.description,
    keywords: `${product.title}, ${defaultSEOConfig.keywords}`,
    openGraph: {
      title: `${product.title} - ${siteConfig.name || 'Sua Empresa'}`,
      description: product.description,
      image: product.image,
    }
  }
  
  return generateSEOMetadata(`/produtos/${params.slug}`, customConfig)
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find(p => p.slug === params.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="py-4 bg-muted/30">
        <div className="container">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/produtos" className="text-muted-foreground hover:text-primary">
              Produtos
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.title}</span>
          </nav>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Button asChild variant="ghost" className="mb-6">
                <Link href="/produtos">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar aos Produtos
                </Link>
              </Button>
              
              <Badge className="mb-4">Produto</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {product.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {product.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/contato">
                    Solicitar Orçamento
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/sobre-nos">
                    Conheça Nossa Equipe
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src={product.image}
                alt={product.title}
                title={product.title}
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              O que está incluído
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">{feature}</h3>
                    <p className="text-sm text-muted-foreground">
                      Solução completa e personalizada para suas necessidades específicas.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Por que escolher este serviço?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Benefícios comprovados que farão a diferença no seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <TrendingUp className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Resultados Comprovados</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Nossos clientes veem resultados mensuráveis em até 30 dias após o início do projeto.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Users className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Equipe Especializada</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Profissionais certificados e com anos de experiência em suas respectivas áreas.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Award className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Suporte Contínuo</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Acompanhamento e suporte 24/7 para garantir o sucesso do seu projeto.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Outros Produtos
              </h2>
              <p className="text-lg text-muted-foreground">
                Conheça outros serviços que podem complementar sua estratégia
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Card key={relatedProduct.id} className="group hover:shadow-lg transition-shadow">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={relatedProduct.image}
                      alt={relatedProduct.title}
                      title={relatedProduct.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{relatedProduct.title}</CardTitle>
                    <CardDescription>{relatedProduct.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full">
                      <Link href={`/produtos/${relatedProduct.slug}`}>
                        Saiba Mais
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <BusinessCTA
        title="Pronto para começar?"
        subtitle={`Entre em contato conosco e receba uma proposta personalizada para ${product.title.toLowerCase()}.`}
        secondaryAction={null}
      />
    </div>
  )
}
