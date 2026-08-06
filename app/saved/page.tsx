import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Saved Scholarships',
  description: 'Your bookmarked scholarships.',
}

export default function SavedPage() {
  return (
    <RoutePlaceholder
      title="Saved Scholarships"
      description="Your bookmarked scholarships and application progress."
      backHref="/results"
    />
  )
}
