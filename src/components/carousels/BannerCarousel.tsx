"use client"

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { banners } from '@/data/banners'
import { FadeIn } from '@/components/animations/FadeIn'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

export function BannerCarousel() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  return (
    <section className="relative h-[400px] md:h-[600px] overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop
        className="h-full"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <div className="relative h-full">
              {/* Imagem para Desktop */}
              <Image
                src={banner.image}
                alt={banner.title}
                title={banner.title}
                fill
                className="hidden md:block object-cover"
                priority={banner.featured}
              />
              {/* Imagem para Mobile */}
              <Image
                src={banner.mobileImage}
                alt={banner.title}
                title={banner.title}
                fill
                className="block md:hidden object-cover"
                priority={banner.featured}
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex items-center">
                <div className="container px-4">
                  <div className="max-w-2xl text-white">
                    <FadeIn delay={0.2}>
                      {index === 0 ? (
                        <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold mb-4">
                          {banner.title}
                        </h1>
                      ) : (
                        <span className="block text-2xl md:text-4xl lg:text-6xl font-bold mb-4">
                          {banner.title}
                        </span>
                      )}
                    </FadeIn>
                    <FadeIn delay={0.4}>
                      <span className="block text-lg md:text-xl lg:text-2xl mb-4 md:mb-6 text-gray-200">
                        {banner.subtitle}
                      </span>
                    </FadeIn>
                    <FadeIn delay={0.6}>
                      <p className="text-sm md:text-lg mb-6 md:mb-8 text-gray-300">
                        {banner.description}
                      </p>
                    </FadeIn>
                    <FadeIn delay={0.8}>
                      <Button asChild size="lg" className="bg-primary hover:bg-primary-hover">
                        <Link href={banner.ctaLink}>
                          {banner.cta}
                        </Link>
                      </Button>
                    </FadeIn>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
