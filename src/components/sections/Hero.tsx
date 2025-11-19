import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ReactNode } from 'react'

interface HeroProps {
  badge?: string
  title: string
  subtitle: string
  children?: ReactNode
  className?: string
  variant?: 'default' | 'center' | 'left'
  backgroundImage?: string
  overlay?: boolean
}

export function Hero({ 
  badge, 
  title, 
  subtitle, 
  children, 
  className = '',
  variant = 'center',
  backgroundImage,
  overlay = true
}: HeroProps) {
  const alignmentClass = variant === 'left' ? 'text-left' : 'text-center'
  const containerClass = variant === 'left' ? 'max-w-6xl' : 'max-w-4xl mx-auto'
  
  const backgroundStyle = backgroundImage 
    ? { backgroundImage: `url(${backgroundImage})` }
    : {}
    
  const sectionClasses = backgroundImage
    ? `py-20 bg-cover bg-center bg-no-repeat relative ${className}`
    : `py-20 bg-gradient-to-br from-blue-50 to-slate-100 ${className}`

  return (
    <section 
      className={sectionClasses}
      style={backgroundStyle}
    >
      {backgroundImage && overlay && (
        <div className="absolute inset-0 bg-black/50" />
      )}
      <div className="container relative z-10">
        <div className={`${containerClass} ${alignmentClass}`}>
          {badge && (
            <Badge className={`mb-6 ${backgroundImage ? 'bg-white/90 text-black' : ''}`}>
              {badge}
            </Badge>
          )}
          <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${backgroundImage ? 'text-white' : ''}`}>
            {title}
          </h1>
          <p className={`text-xl mb-8 ${backgroundImage ? 'text-white/90' : 'text-muted-foreground'}`}>
            {subtitle}
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}

// Componente específico para Hero com botões de ação
interface HeroWithActionsProps extends Omit<HeroProps, 'children'> {
  primaryAction?: {
    label: string
    href: string
    variant?: 'default' | 'outline' | 'secondary'
  }
  secondaryAction?: {
    label: string
    href: string
    variant?: 'default' | 'outline' | 'secondary'
  }
}

export function HeroWithActions({
  primaryAction,
  secondaryAction,
  ...heroProps
}: HeroWithActionsProps) {
  return (
    <Hero {...heroProps}>
      {(primaryAction || secondaryAction) && (
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {primaryAction && (
            <Button asChild variant={primaryAction.variant || 'default'} size="lg">
              <Link href={primaryAction.href}>
                {primaryAction.label}
              </Link>
            </Button>
          )}
          {secondaryAction && (
            <Button asChild variant={secondaryAction.variant || 'outline'} size="lg">
              <Link href={secondaryAction.href}>
                {secondaryAction.label}
              </Link>
            </Button>
          )}
        </div>
      )}
    </Hero>
  )
}
