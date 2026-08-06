'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ScoreRingProps {
  value: number
  label?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showLabel?: boolean
}

const SIZES = {
  sm: { size: 64, stroke: 6 },
  md: { size: 96, stroke: 8 },
  lg: { size: 128, stroke: 10 },
}

function toneForValue(value: number): string {
  if (value >= 71) return 'stroke-success-600'
  if (value >= 41) return 'stroke-warning-600'
  return 'stroke-danger-600'
}

export function ScoreRing({
  value,
  label,
  size = 'md',
  className,
  showLabel = true,
}: ScoreRingProps) {
  const { size: px, stroke } = SIZES[size]
  const [progress, setProgress] = React.useState(0)

  const radius = (px - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(100, Math.max(0, value))

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) {
      setProgress(clamped)
      return
    }
    const id = requestAnimationFrame(() => setProgress(clamped))
    return () => cancelAnimationFrame(id)
  }, [clamped])

  const offset = circumference * (1 - progress / 100)

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <div className="relative" style={{ width: px, height: px }}>
        <svg width={px} height={px} className="-rotate-90" aria-hidden="true">
          <circle
            cx={px / 2}
            cy={px / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            className="stroke-slate-200"
          />
          <circle
            cx={px / 2}
            cy={px / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            className={cn(
              'transition-all duration-700 ease-out',
              toneForValue(clamped)
            )}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={cn(
              'font-display font-bold leading-none text-slate-900',
              size === 'sm' && 'text-xl',
              size === 'md' && 'text-3xl',
              size === 'lg' && 'text-4xl'
            )}
          >
            {Math.round(progress)}
          </span>
        </div>
      </div>
      {showLabel && label && (
        <span className="text-xs font-medium tracking-wide text-slate-500">{label}</span>
      )}
    </div>
  )
}
