"use client"

import { ReactNode } from 'react'
import { useSlideInRight } from '@/lib/hooks/useGSAP'

interface SlideInRightProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

export function SlideInRight({ children, delay = 0, duration = 1, className }: SlideInRightProps) {
  const ref = useSlideInRight(delay, duration)

  return (
    <div ref={ref} className={`overflow-hidden ${className || ''}`}>
      {children}
    </div>
  )
}
