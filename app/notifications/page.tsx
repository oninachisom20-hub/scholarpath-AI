import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Notification Settings',
  description: 'Manage your email and browser reminders.',
}

export default function NotificationsPage() {
  return (
    <RoutePlaceholder
      title="Notification Settings"
      description="Choose which email and browser deadline reminders you receive."
      backHref="/settings"
    />
  )
}
