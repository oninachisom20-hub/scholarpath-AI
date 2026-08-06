import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Track your scholarship deadlines and action plans.',
}

export default function DashboardPage() {
  return (
    <RoutePlaceholder
      title="Deadline Tracker Dashboard"
      description="Countdowns, backwards action plans, and application status for your saved scholarships."
      backHref="/"
    />
  )
}
