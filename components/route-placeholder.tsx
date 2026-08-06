import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface RoutePlaceholderProps {
  title: string
  description: string
  backHref?: string
}

export function RoutePlaceholder({ title, description, backHref = '/' }: RoutePlaceholderProps) {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-background px-5 py-16">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <h1 className="font-display text-2xl font-bold text-slate-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
          <p className="mt-4 rounded-md bg-primary-light px-4 py-3 text-sm font-medium text-primary-700">
            Scaffolded — this screen ships in the next implementation pass.
          </p>
          <Button asChild variant="ghost" size="sm" className="mt-6">
            <Link href={backHref}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}
