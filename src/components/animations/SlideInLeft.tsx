"use client"

import { ReactNode } from 'react'
import { useSlideInLeft } from '@/lib/hooks/useGSAP'

interface SlideInLeftProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

export function SlideInLeft({ children, delay = 0, duration = 1, className }: SlideInLeftProps) {
  const ref = useSlideInLeft(delay, duration)

  return (
    <div ref={ref} className={`overflow-hidden ${className || ''}`}>
      {children}
    </div>
  )
}
