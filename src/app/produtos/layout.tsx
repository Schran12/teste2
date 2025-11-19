import type { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo-config.js'

export const metadata: Metadata = generateSEOMetadata('/produtos')

export default function ProdutosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
