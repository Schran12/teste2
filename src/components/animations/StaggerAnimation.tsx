"use client"

import { ReactNode } from 'react'
import { useStaggerAnimation } from '@/lib/hooks/useGSAP'

interface StaggerAnimationProps {
  children: ReactNode
  selector: string
  animation?: 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'scaleIn'
  stagger?: number
  delay?: number
  className?: string
}

export function StaggerAnimation({ 
  children, 
  selector, 
  animation = 'fadeIn', 
  stagger = 0.2, 
  delay = 0, 
  className 
}: StaggerAnimationProps) {
  const ref = useStaggerAnimation(selector, animation, stagger, delay)

  return (
    <div ref={ref} className={`overflow-hidden ${className || ''}`}>
      {children}
    </div>
  )
}
