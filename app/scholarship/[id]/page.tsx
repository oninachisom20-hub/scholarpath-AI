import type { Metadata } from 'next'
import { RoutePlaceholder } from '@/components/route-placeholder'

export const metadata: Metadata = {
  title: 'Scholarship Details',
  description: 'Full scholarship information, requirements, and verification.',
}

interface ScholarshipDetailPageProps {
  params: { id: string }
}

export default function ScholarshipDetailPage({ params }: ScholarshipDetailPageProps) {
  return (
    <RoutePlaceholder
      title="Scholarship Detail"
      description={`Full information for scholarship "${params.id}" — requirements, legitimacy breakdown, readiness score, and reality check.`}
      backHref="/results"
    />
  )
}
