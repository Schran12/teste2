import { siteConfig } from './site-config.js'

/**
 * Configuração de SEO por página/rota
 * Similar ao switch case do PHP, mas usando objetos JavaScript
 */
export const seoConfig = {
  // Página inicial
  '/': {
    title: `${siteConfig.name} - Marketing Digital e Desenvolvimento Web`,
    description: 'Agência de marketing digital especializada em soluções inovadoras para seu negócio. SEO, Google Ads, Desenvolvimento Web e muito mais.',
    keywords: 'marketing digital, SEO, Google Ads, desenvolvimento web, agência digital',
    hero: {
      title: 'Transforme Seu Negócio com Marketing Digital',
      subtitle: 'Soluções inovadoras e estratégias personalizadas para fazer sua empresa crescer no mundo digital',
    },
    openGraph: {
      title: `${siteConfig.name} - Marketing Digital`,
      description: 'Agência especializada em marketing digital com foco em resultados mensuráveis.',
      image: '/og-home.jpg',
    }
  },

  // Página sobre nós
  '/sobre-nos': {
    title: `Sobre Nós`,
    description: 'Conheça nossa história, valores e equipe. Há mais de 20 anos transformando ideias em resultados através do marketing digital.',
    keywords: 'sobre nós, história da empresa, equipe, valores, agência digital',
    hero: {
      title: 'Transformando Ideias em Resultados',
      subtitle: 'Há mais de 20 anos, ajudamos empresas a crescer e se destacar no mercado digital através de estratégias inovadoras e soluções personalizadas.',
    },
    openGraph: {
      title: `Sobre Nós - ${siteConfig.name}`,
      description: 'Conheça nossa história e equipe especializada em marketing digital.',
      image: '/og-sobre.jpg',
    }
  },

  // Página de produtos
  '/produtos': {
    title: `Produtos e Serviços`,
    description: 'Descubra nossos produtos e serviços de marketing digital: SEO, Google Ads, Social Media, Desenvolvimento Web e muito mais.',
    keywords: 'produtos, serviços, SEO, Google Ads, social media, desenvolvimento web',
    hero: {
      title: 'Nossos Produtos e Serviços',
      subtitle: 'Soluções completas de marketing digital para impulsionar seu negócio e gerar resultados excepcionais.',
    },
    openGraph: {
      title: `Produtos e Serviços - ${siteConfig.name}`,
      description: 'Conheça nossos produtos e serviços de marketing digital.',
      image: '/og-produtos.jpg',
    }
  },

  // Página de contato
  '/contato': {
    title: `Contato`,
    description: 'Entre em contato conosco para solicitar um orçamento personalizado. Estamos prontos para ajudar seu negócio a crescer.',
    keywords: 'contato, orçamento, fale conosco, atendimento',
    hero: {
      title: 'Vamos Conversar?',
      subtitle: 'Entre em contato conosco e descubra como podemos ajudar seu negócio a alcançar novos patamares no marketing digital.',
    },
    openGraph: {
      title: `Contato - ${siteConfig.name}`,
      description: 'Entre em contato para solicitar um orçamento personalizado.',
      image: '/og-contato.jpg',
    }
  },

  // Página de obrigado
  '/obrigado': {
    title: `Obrigado`,
    description: 'Obrigado por entrar em contato! Em breve nossa equipe entrará em contato com você.',
    keywords: 'obrigado, contato enviado, agradecimento',
    hero: {
      title: 'Obrigado pelo Contato!',
      subtitle: 'Recebemos sua mensagem e em breve nossa equipe entrará em contato com você.',
    },
    openGraph: {
      title: `Obrigado - ${siteConfig.name}`,
      description: 'Obrigado por entrar em contato conosco!',
      image: '/og-obrigado.jpg',
    }
  },

  // Página de política de privacidade
  '/politica-de-privacidade': {
    title: `Política de Privacidade`,
    description: 'Conheça nossa política de privacidade e como tratamos seus dados pessoais de acordo com a LGPD.',
    keywords: 'política de privacidade, LGPD, proteção de dados, privacidade',
    hero: {
      title: 'Política de Privacidade',
      subtitle: 'Transparência e segurança no tratamento dos seus dados pessoais.',
    },
    openGraph: {
      title: `Política de Privacidade - ${siteConfig.name}`,
      description: 'Nossa política de privacidade e proteção de dados.',
      image: '/og-politica.jpg',
    }
  },

  // Configuração padrão para páginas não mapeadas
  default: {
    title: `${siteConfig.name} - Marketing Digital`,
    description: siteConfig.description || 'Agência de marketing digital especializada em soluções inovadoras.',
    keywords: 'marketing digital, agência digital, SEO, desenvolvimento web',
    hero: {
      title: 'Bem-vindo',
      subtitle: 'Soluções inovadoras de marketing digital para seu negócio.',
    },
    openGraph: {
      title: `${siteConfig.name}`,
      description: siteConfig.description || 'Agência de marketing digital.',
      image: '/og-image.jpg',
    }
  }
}

/**
 * Função para obter configuração de SEO baseada na rota
 * Similar ao switch case do PHP
 * @param {string} pathname - Caminho da página (ex: '/', '/sobre-nos')
 * @returns {Object} Configuração de SEO da página
 */
export function getSEOConfig(pathname) {
  // Remove trailing slash para normalizar
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
  
  // Verifica se existe configuração específica para a rota
  if (seoConfig[normalizedPath]) {
    return seoConfig[normalizedPath]
  }
  
  // Verifica rotas dinâmicas (ex: /produtos/[slug])
  if (normalizedPath.startsWith('/produtos/')) {
    return {
      ...seoConfig.default,
      title: `Produto - ${siteConfig.name}`,
      description: 'Conheça nossos produtos e serviços de marketing digital.',
      hero: {
        title: 'Nosso Produto',
        subtitle: 'Solução especializada para seu negócio.',
      }
    }
  }
  
  // Retorna configuração padrão se não encontrar específica
  return seoConfig.default
}

/**
 * Função para gerar metadados do Next.js baseado na rota
 * @param {string} pathname - Caminho da página
 * @param {Object} customConfig - Configurações customizadas (opcional)
 * @returns {Object} Objeto de metadados do Next.js
 */
export function generateMetadata(pathname, customConfig = {}) {
  const config = getSEOConfig(pathname)
  const merged = { ...config, ...customConfig }
  
  return {
    title: merged.title,
    description: merged.description,
    keywords: merged.keywords,
    openGraph: {
      title: merged.openGraph?.title || merged.title,
      description: merged.openGraph?.description || merged.description,
      url: `${siteConfig.url}${pathname}`,
      siteName: siteConfig.name,
      images: [merged.openGraph?.image || '/og-image.jpg'],
      locale: 'pt_BR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: merged.openGraph?.title || merged.title,
      description: merged.openGraph?.description || merged.description,
      images: [merged.openGraph?.image || '/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

/**
 * Função para obter dados do hero baseado na rota
 * @param {string} pathname - Caminho da página
 * @returns {Object} Dados do hero (title, subtitle)
 */
export function getHeroData(pathname) {
  const config = getSEOConfig(pathname)
  return config.hero
}
