import { usePathname } from 'next/navigation'
import { getSEOConfig, getHeroData } from '../seo-config.js'

/**
 * Hook personalizado para obter dados de SEO e Hero da página atual
 * Facilita o uso dos dados configurados no seo-config.js
 */
export function useSEO() {
  const pathname = usePathname()
  
  const seoConfig = getSEOConfig(pathname)
  const heroData = getHeroData(pathname)
  
  return {
    seo: seoConfig,
    hero: heroData,
    pathname,
  }
}
