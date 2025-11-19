"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const pathname = usePathname()

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setIsDropdownOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/images/logo/logo.png" 
              alt={siteConfig.name || "Logo"} 
              title={siteConfig.name || "Logo"}
              width={100} 
              height={100} 
              className="h-24 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {siteConfig.navigation.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  <div className="relative group">
                    <Link 
                      href={item.href}
                      className={`inline-flex items-center space-x-1 px-3 py-2 text-base font-medium transition-colors hover:text-primary ${
                        pathname === item.href || pathname.startsWith(item.href) ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="h-4 w-4" />
                    </Link>
                    <div className="absolute top-full left-0 mt-1 w-48 bg-background border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-base hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center px-3 py-2 text-base font-medium transition-colors hover:text-primary ${
                      pathname === item.href ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button asChild>
              <Link href="/contato">Solicitar Orçamento</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
            <span className="sr-only">Abrir menu</span>
          </Button>
        </div>
      </header>

      {/* Overlay para menu mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-[55] lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Menu mobile lateral */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 shadow-2xl z-[60] transform transition-transform duration-300 ease-in-out lg:hidden ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header do menu mobile */}
          <div className="flex items-center justify-between p-6 border-b border-blue-700/50">
            <span className="text-white text-base font-semibold">Menu</span>
            <button
              onClick={closeMobileMenu}
              className="text-gray-300 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Conteúdo do menu mobile */}
          <div className="flex-1 overflow-y-auto">
            <nav className="p-6 space-y-8">
              {siteConfig.navigation.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <div>
                      <div className="flex items-center justify-between">
                        <Link 
                          href={item.href}
                          className="text-pink-400 hover:text-pink-300 transition-colors font-bold uppercase text-base tracking-wide flex-1"
                          onClick={closeMobileMenu}
                        >
                          {item.name.toUpperCase()}
                        </Link>
                        <button
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          className="text-pink-400 hover:text-pink-300 transition-colors ml-2"
                        >
                          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      <div className={`overflow-hidden transition-all duration-300 ${isDropdownOpen ? 'max-h-40 mt-4' : 'max-h-0'}`}>
                        <div className="ml-4 space-y-3">
                          {item.children.map((child) => (
                            <Link 
                              key={child.name}
                              href={child.href} 
                              className="block text-gray-300 hover:text-pink-400 transition-colors text-sm"
                              onClick={closeMobileMenu}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link 
                      href={item.href} 
                      className="block text-white hover:text-pink-400 transition-colors font-bold uppercase text-base tracking-wide"
                      onClick={closeMobileMenu}
                    >
                      {item.name.toUpperCase()}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Footer do menu mobile */}
          <div className="p-6 border-t border-blue-700/50">
            <Button 
              asChild 
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-4 rounded-full text-lg transition-all duration-300"
            >
              <Link href="/contato" onClick={closeMobileMenu}>
                Contato
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
