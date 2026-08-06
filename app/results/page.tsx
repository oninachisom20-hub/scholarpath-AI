import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Your Matches',
  description: 'Your personalized, ranked scholarship shortlist.',
}

export default function ResultsPage() {
  return (
    <RoutePlaceholder
      title="Scholarship Match Feed"
      description="Your ranked matches with eligibility fit and legitimacy scores."
      backHref="/find/preferences"
    />
  )
}
