import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function daysRemaining(deadline: string | Date): number {
  const now = new Date()
  const end = new Date(deadline)
  const diff = end.getTime() - now.getTime()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export function deadlineUrgency(deadline: string | Date): {
  label: string
  tone: 'success' | 'warning' | 'danger' | 'muted'
} {
  const days = daysRemaining(deadline)
  if (days > 30) return { label: `${days} days left`, tone: 'success' }
  if (days > 14) return { label: `${days} days left`, tone: 'warning' }
  if (days > 0) return { label: `${days} days left`, tone: 'danger' }
  return { label: 'Closed', tone: 'muted' }
}
