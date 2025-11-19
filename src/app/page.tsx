import type { Metadata } from 'next'
import { BannerCarousel } from '@/components/carousels/BannerCarousel'
import { Company } from '@/components/sections/Company'
import { ProductsCarousel } from '@/components/carousels/ProductsCarousel'
import { TestimonialsCarousel } from '@/components/carousels/TestimonialsCarousel'
import { ClientsCarousel } from '@/components/carousels/ClientsCarousel'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo-config.js'

export const metadata: Metadata = generateSEOMetadata('/')

export default function HomePage() {
  return (
    <>
      <BannerCarousel />
      <Company />
      <ProductsCarousel />
      <TestimonialsCarousel />
      <ClientsCarousel />
      <ContactCTA />
    </>
  )
}
