import Link from 'next/link'
import { GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600">
            <GraduationCap className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold text-slate-900">
            ScholarPath<span className="text-primary-600"> AI</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          <Link href="/results" className="text-sm font-medium text-slate-600 hover:text-primary-600">
            Scholarships
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary-600">
            Dashboard
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild variant="primary" size="sm">
            <Link href="/find">Find My Scholarships</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
