"use client"

import { ReactNode } from 'react'
import { useFadeIn } from '@/lib/hooks/useGSAP'

interface FadeInProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

export function FadeIn({ children, delay = 0, duration = 1, className }: FadeInProps) {
  const ref = useFadeIn(delay, duration)

  return (
    <div ref={ref} className={`overflow-hidden ${className || ''}`}>
      {children}
    </div>
  )
}
