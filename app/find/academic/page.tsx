import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Academic Details',
  description: 'Tell us about your studies — Step 2 of 3.',
}

export default function AcademicPage() {
  return (
    <RoutePlaceholder
      title="Profile Setup — Step 2: Academic Details"
      description="Field of study, GPA, and language scores."
      backHref="/find"
    />
  )
}
