import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Preferences',
  description: 'Set your study destination preferences — Step 3 of 3.',
}

export default function PreferencesPage() {
  return (
    <RoutePlaceholder
      title="Profile Setup — Step 3: Preferences"
      description="Destination, financial need, and optional document uploads."
      backHref="/find/academic"
    />
  )
}
