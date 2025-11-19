import type { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo-config.js'

export const metadata: Metadata = generateSEOMetadata('/obrigado')

export default function ObrigadoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
