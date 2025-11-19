export const siteConfig = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME,
  url: process.env.NEXT_PUBLIC_SITE_URL,
  author: process.env.NEXT_PUBLIC_COMPANY_NAME,
  links: {
    email: process.env.NEXT_PUBLIC_COMPANY_EMAIL,
    phone: process.env.NEXT_PUBLIC_COMPANY_PHONE,
    phoneLink: process.env.NEXT_PUBLIC_COMPANY_PHONE_LINK,
    whatsapp: process.env.NEXT_PUBLIC_COMPANY_WHATSAPP,
    whatsappLink: process.env.NEXT_PUBLIC_COMPANY_WHATSAPP_LINK,
    address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS,
    addressIframe: process.env.NEXT_PUBLIC_COMPANY_ADDRESS_IFRAME,
    mapLink: process.env.NEXT_PUBLIC_COMPANY_MAP_LINK,
    time: process.env.NEXT_PUBLIC_COMPANY_TIME,
  },
  social: {
    facebook: process.env.NEXT_PUBLIC_COMPANY_FACEBOOK,
    instagram: process.env.NEXT_PUBLIC_COMPANY_INSTAGRAM,
    linkedin: process.env.NEXT_PUBLIC_COMPANY_LINKEDIN,
    youtube: process.env.NEXT_PUBLIC_COMPANY_YOUTUBE,
  },
  navigation: [
    { name: "Home", href: "/" },
    { name: "Sobre Nós", href: "/sobre-nos" },
    { 
      name: "Produtos", 
      href: "/produtos",
      children: [
        { name: "Produto 1", href: "#" },
        { name: "Produto 2", href: "#" },
        { name: "Produto 3", href: "#" },
      ]
    },
    { name: "Blog", href: "#" },
  ],
}
