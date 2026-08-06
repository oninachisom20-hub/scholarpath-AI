import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Find Scholarships',
  description: 'Tell us about yourself — Step 1 of 3.',
}

export default function FindPage() {
  return (
    <RoutePlaceholder
      title="Profile Setup — Step 1: Basic Info"
      description="Nationality, name, and degree level. No signup required."
    />
  )
}
