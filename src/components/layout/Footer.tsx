import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container">
        {/* Seção principal */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row lg:flex-row gap-8 md:gap-16 lg:gap-20 justify-center md:justify-between items-center md:items-start max-w-5xl mx-auto">
            {/* Logo e descrição */}
            <div className="flex-shrink-0 w-full md:w-80 flex flex-col items-center md:items-start text-center md:text-left">
              <Link href="/" className="inline-block mb-3">
                <Image 
                  src="/images/logo/logo.png" 
                  alt={siteConfig.name || "Logo"} 
                  title={siteConfig.name || "Logo"} 
                  width={200} 
                  height={80}
                  className="h-20 w-auto" 
                />
              </Link>
              <p className="text-muted-foreground mb-3 leading-relaxed text-base">
                Somos uma empresa comprometida em oferecer produtos e serviços de qualidade, 
                sempre buscando a excelência no atendimento e a satisfação dos nossos clientes.
              </p>
              <div className="flex space-x-4">
                {siteConfig.social.facebook && (
                  <Link
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Facebook className="w-6 h-6" />
                    <span className="sr-only">Facebook</span>
                  </Link>
                )}
                {siteConfig.social.instagram && (
                  <Link
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                    <span className="sr-only">Instagram</span>
                  </Link>
                )}
                {siteConfig.social.linkedin && (
                  <Link
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                    <span className="sr-only">LinkedIn</span>
                  </Link>
                )}
                {siteConfig.social.youtube && (
                  <Link
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Youtube className="w-6 h-6" />
                    <span className="sr-only">YouTube</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Links rápidos */}
            <div className="flex flex-col items-center md:items-start">
              <div className="w-fit">
                <span className="font-semibold text-xl mb-4 text-center md:text-left block">
                  Navegação
                </span>
                <ul className="space-y-2 text-center md:text-left">
                  {siteConfig.navigation.map((item) => (
                    <li key={item.name}>
                      <Link 
                        href={item.href} 
                        className="text-muted-foreground hover:text-primary transition-colors text-base"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contato */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="font-semibold text-xl mb-4 block">Contato</span>
              <div className="space-y-3">
                 {(siteConfig.links.phone || siteConfig.links.email) && (
                   <div>
                     <span className="text-primary font-semibold mb-2 block text-base">Central de Atendimento</span>
                     {siteConfig.links.phone && (
                       <a 
                         href={`tel:${siteConfig.links.phoneLink}`}
                         className="text-muted-foreground hover:text-primary transition-colors block text-base"
                       >
                         {siteConfig.links.phone}
                       </a>
                     )}
                     {siteConfig.links.email && (
                       <a 
                         href={`mailto:${siteConfig.links.email}`}
                         className="text-muted-foreground hover:text-primary transition-colors block text-base"
                       >
                         {siteConfig.links.email}
                       </a>
                     )}
                   </div>
                 )}

                 {siteConfig.links.address && (
                   <div>
                     <span className="text-primary font-semibold mb-2 block text-base">Endereço</span>
                     <a 
                       href={siteConfig.links.mapLink || `https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.links.address)}`}
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="text-muted-foreground hover:text-primary transition-colors block text-base"
                     >
                       {siteConfig.links.address}
                     </a>
                   </div>
                 )}

                 {siteConfig.links.whatsapp && (
                   <div>
                     <span className="text-primary font-semibold mb-2 block text-base">WhatsApp</span>
                     <a 
                       href={siteConfig.links.whatsappLink || `https://wa.me/${siteConfig.links.whatsapp.replace(/\D/g, '')}`} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="text-muted-foreground hover:text-primary transition-colors block text-base"
                     >
                       {siteConfig.links.whatsapp}
                     </a>
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>

        {/* Seção inferior */}
        <div className="border-t py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 max-w-5xl mx-auto">
            <div className="text-muted-foreground text-sm text-center md:text-left">
              © {currentYear} {siteConfig.name || "Empresa"}. Todos os direitos reservados.
            </div>
            <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-6">
              <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 text-sm">
                <Link 
                  href="/politica-de-privacidade" 
                  className="text-muted-foreground hover:text-primary transition-colors text-center md:text-left"
                >
                  Política de Privacidade
                </Link>
                <Link 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors text-center md:text-left"
                >
                  Mapa do Site
                </Link>
              </div>

              {/* Logo Bloomin - desktop (lg, xl) */}
              <div className="hidden lg:block lg:ml-6 lg:pl-6 lg:border-l">
                <a 
                  href="https://bloomin.com.br/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block opacity-60 hover:opacity-100 transition-opacity duration-300"
                >
                  <Image 
                    src="/images/logo/logo-bloomin.webp" 
                    alt="Desenvolvido por Bloomin"
                    title="Desenvolvido por Bloomin" 
                    width={150} 
                    height={50} 
                    className="h-10 w-auto object-contain brightness-0" 
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Logo Bloomin - mobile e md (seção separada) */}
          <div className="lg:hidden pt-3 border-t mt-3">
            <div className="flex justify-center max-w-5xl mx-auto">
              <a 
                href="https://bloomin.com.br/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <Image 
                  src="/images/logo/logo-bloomin.webp" 
                  alt="Desenvolvido por Bloomin" 
                  title="Desenvolvido por Bloomin"
                  width={150} 
                  height={50} 
                  className="h-10 w-auto object-contain brightness-0" 
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
