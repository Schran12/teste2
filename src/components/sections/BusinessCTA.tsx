import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface BusinessCTAProps {
  title?: string
  subtitle?: string
  primaryAction?: {
    label: string
    href: string
  }
  secondaryAction?: {
    label: string
    href: string
  } | null
  className?: string
}

export function BusinessCTA({
  title = "Pronto para Transformar Seu Negócio?",
  subtitle = "Entre em contato conosco e descubra como podemos ajudar você a alcançar seus objetivos de marketing digital.",
  primaryAction = {
    label: "Solicitar Orçamento",
    href: "/contato"
  },
  secondaryAction = {
    label: "Ver Nossos Produtos", 
    href: "/produtos"
  },
  className = ""
}: BusinessCTAProps) {
  return (
    <section className={`py-16 bg-primary text-primary-foreground ${className}`}>
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          {title}
        </h2>
        <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="secondary" size="lg">
            <Link href={primaryAction.href}>
              {primaryAction.label}
            </Link>
          </Button>
          {secondaryAction && (
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="border-white text-white bg-transparent hover:bg-white hover:text-primary"
            >
              <Link href={secondaryAction.href}>
                {secondaryAction.label}
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
