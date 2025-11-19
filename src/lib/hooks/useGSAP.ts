"use client"

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Registrar o plugin ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useGSAP() {
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    return () => {
      // Limpar ScrollTriggers quando o componente for desmontado
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return elementRef
}

// Hook para animações de fade in
export function useFadeIn(delay = 0, duration = 1) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!elementRef.current) return

    const element = elementRef.current
    
    // Usar valores menores em dispositivos móveis
    const isMobile = window.innerWidth < 768
    const slideDistance = isMobile ? 30 : 50

    gsap.fromTo(element, 
      { 
        opacity: 0, 
        y: slideDistance 
      },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill()
        }
      })
    }
  }, [delay, duration])

  return elementRef
}

// Hook para animações de slide in da esquerda
export function useSlideInLeft(delay = 0, duration = 1) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!elementRef.current) return

    const element = elementRef.current
    
    // Usar valores menores em dispositivos móveis
    const isMobile = window.innerWidth < 768
    const slideDistance = isMobile ? -50 : -100

    gsap.fromTo(element,
      {
        opacity: 0,
        x: slideDistance
      },
      {
        opacity: 1,
        x: 0,
        duration,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill()
        }
      })
    }
  }, [delay, duration])

  return elementRef
}

// Hook para animações de slide in da direita
export function useSlideInRight(delay = 0, duration = 1) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!elementRef.current) return

    const element = elementRef.current
    
    // Usar valores menores em dispositivos móveis
    const isMobile = window.innerWidth < 768
    const slideDistance = isMobile ? 50 : 100

    gsap.fromTo(element,
      {
        opacity: 0,
        x: slideDistance
      },
      {
        opacity: 1,
        x: 0,
        duration,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill()
        }
      })
    }
  }, [delay, duration])

  return elementRef
}

// Hook para animações de scale in
export function useScaleIn(delay = 0, duration = 1) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!elementRef.current) return

    const element = elementRef.current

    gsap.fromTo(element,
      {
        opacity: 0,
        scale: 0.8
      },
      {
        opacity: 1,
        scale: 1,
        duration,
        delay,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill()
        }
      })
    }
  }, [delay, duration])

  return elementRef
}

// Hook para animações de stagger (múltiplos elementos)
export function useStaggerAnimation(
  selector: string, 
  animation: 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'scaleIn' = 'fadeIn',
  stagger = 0.2,
  delay = 0
) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const elements = container.querySelectorAll(selector)

    if (elements.length === 0) return

    let fromVars: any = { opacity: 0 }
    let toVars: any = { opacity: 1 }

    // Usar valores menores em dispositivos móveis
    const isMobile = window.innerWidth < 768
    
    switch (animation) {
      case 'slideInLeft':
        fromVars.x = isMobile ? -50 : -100
        toVars.x = 0
        break
      case 'slideInRight':
        fromVars.x = isMobile ? 50 : 100
        toVars.x = 0
        break
      case 'scaleIn':
        fromVars.scale = 0.8
        toVars.scale = 1
        toVars.ease = "back.out(1.7)"
        break
      default:
        fromVars.y = isMobile ? 30 : 50
        toVars.y = 0
    }

    toVars.duration = 1
    toVars.delay = delay
    toVars.stagger = stagger
    toVars.ease = toVars.ease || "power2.out"

    gsap.fromTo(elements, fromVars, {
      ...toVars,
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === container) {
          trigger.kill()
        }
      })
    }
  }, [selector, animation, stagger, delay])

  return containerRef
}
