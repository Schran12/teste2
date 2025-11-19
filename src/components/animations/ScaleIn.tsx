"use client"

import { ReactNode } from 'react'
import { useScaleIn } from '@/lib/hooks/useGSAP'

interface ScaleInProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

export function ScaleIn({ children, delay = 0, duration = 1, className }: ScaleInProps) {
  const ref = useScaleIn(delay, duration)

  return (
    <div ref={ref} className={`overflow-hidden ${className || ''}`}>
      {children}
    </div>
  )
}
