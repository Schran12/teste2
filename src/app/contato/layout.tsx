import type { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo-config.js'

export const metadata: Metadata = generateSEOMetadata('/contato')

export default function ContatoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
