import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Log In',
  description: 'Welcome back.',
}

export default function LoginPage() {
  return (
    <RoutePlaceholder
      title="Log In"
      description="Returning users — sign in to access your saved scholarships and dashboard."
      backHref="/"
    />
  )
}
