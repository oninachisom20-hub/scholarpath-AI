import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs font-medium leading-none',
  {
    variants: {
      variant: {
        verified: 'bg-success-100 text-success-600',
        'needs-review': 'bg-warning-100 text-warning-600',
        'likely-scam': 'bg-danger-100 text-danger-600',
        expired: 'bg-slate-100 text-slate-500',
        primary: 'bg-primary-50 text-primary-600',
        neutral: 'bg-slate-100 text-slate-600',
        outline: 'border border-slate-300 text-slate-600',
      },
      size: {
        default: 'h-6 px-2',
        sm: 'h-5 px-1.5 text-[11px]',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
