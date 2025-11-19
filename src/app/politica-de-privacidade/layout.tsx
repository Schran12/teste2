import type { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo-config.js'

export const metadata: Metadata = generateSEOMetadata('/politica-de-privacidade')

export default function PoliticaPrivacidadeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
