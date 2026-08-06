import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Profile Settings',
  description: 'Edit your profile and preferences.',
}

export default function SettingsPage() {
  return (
    <RoutePlaceholder
      title="Profile Settings"
      description="Edit your profile details, GPA, and study preferences."
      backHref="/dashboard"
    />
  )
}
