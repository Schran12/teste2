"use client"

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'
import { testimonials } from '@/data/testimonials'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

export function TestimonialsCarousel() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">O que nossos clientes dizem</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Depoimentos reais de clientes que transformaram seus negócios conosco
          </p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ 
              clickable: true,
              el: '.custom-pagination'
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="mb-8"
          >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="h-auto">
              <Card className="h-full flex flex-col">
                <CardContent className="p-6 text-center flex-1 flex flex-col justify-between min-h-[400px]">
                  <div className="flex flex-col items-center">
                    <div className="relative h-16 w-16 rounded-full overflow-hidden mx-auto mb-4">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        title={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="font-semibold mb-1">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground mb-4">
                      {testimonial.role}
                    </div>
                    <div className="flex items-center justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-muted-foreground italic flex-1 flex items-center">
                    "{testimonial.content}"
                  </blockquote>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
          </Swiper>
          <div className="custom-pagination flex justify-center mt-8 space-x-2"></div>
        </div>
      </div>
    </section>
  )
}
