import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Create your account to save progress and get reminders.',
}

export default function SignUpPage() {
  return (
    <RoutePlaceholder
      title="Sign Up"
      description="Create an account with email or Google to save your matches and get deadline reminders."
      backHref="/"
    />
  )
}
