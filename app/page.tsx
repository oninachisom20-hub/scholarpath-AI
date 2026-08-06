import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Globe,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScoreRing } from '@/components/ui/score-ring'

const howItWorks = [
  {
    step: '01',
    title: 'Build your profile',
    description:
      'Answer a few simple questions about your nationality, degree, grades, and goals. No signup required.',
  },
  {
    step: '02',
    title: 'Get your ranked matches',
    description:
      'We verify and score every scholarship against your profile — showing your fit, legitimacy, and odds.',
  },
  {
    step: '03',
    title: 'Apply with a plan',
    description:
      'Track deadlines, tick off a readiness checklist, and get email reminders before applications close.',
  },
]

const features = [
  {
    icon: ShieldCheck,
    title: 'Legitimacy Score',
    description:
      'Every scholarship is verified with an 8-point check. Spot scams before they waste your time.',
  },
  {
    icon: Target,
    title: 'Eligibility Fit Score',
    description:
      'No more 200 irrelevant results. See exactly how well you match — ranked from 0–100%.',
  },
  {
    icon: ClipboardCheck,
    title: 'Readiness Score',
    description:
      'Know what documents you still need and exactly what to do next for every application.',
  },
  {
    icon: Clock,
    title: 'Smart Deadline Tracker',
    description:
      'Countdowns that work backwards from your deadline, plus email reminders at 30, 14, 7, and 2 days.',
  },
]

const faqs = [
  {
    question: 'Is ScholarPath AI free to use?',
    answer:
      'Yes. Building your profile and viewing your matched scholarships is completely free. You can save up to 3 scholarships on the free plan and upgrade anytime.',
  },
  {
    question: 'Do you sign me up for these scholarships?',
    answer:
      'No — we never apply on your behalf. We verify opportunities, tell you if you qualify, and coach you through the application process.',
  },
  {
    question: 'How do you know a scholarship is legit?',
    answer:
      'Every scholarship passes an 8-point verification check covering official sources, credibility, payment requests, and domain history. Anything we cannot verify is flagged.',
  },
  {
    question: 'Which students is this for?',
    answer:
      'We are built for students in Nigeria and across Africa seeking undergraduate, Masters, or PhD funding anywhere in the world.',
  },
]

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary-light/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-16 text-center md:py-24">
          <Badge variant="primary" className="h-7 px-3">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Built for students in emerging markets
          </Badge>
          <h1 className="max-w-3xl text-balance font-display text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Stop applying blind. Find scholarships you{' '}
            <span className="text-primary-600">actually qualify for</span>.
          </h1>
          <p className="max-w-2xl text-lg text-slate-700">
            Upload your profile once. Get a personalized, verified, ranked shortlist of
            scholarships that match who you are — with an honest fit score and a clear
            plan to apply and win.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="primary">
              <Link href="/find">
                Find My Scholarships <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="#how-it-works">See how it works</Link>
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success-600" aria-hidden="true" />
              Free to start
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success-600" aria-hidden="true" />
              No signup required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success-600" aria-hidden="true" />
              2 minutes to your first match
            </span>
          </div>
        </div>
      </section>

      {/* Score preview strip */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-10 md:flex-row md:justify-around">
          <ScoreRing value={92} label="Eligibility fit" size="md" />
          <ScoreRing value={96} label="Legitimacy" size="md" />
          <ScoreRing value={68} label="Readiness" size="md" />
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="text-center text-3xl font-bold text-slate-900">How it works</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
            Three steps between you and the scholarships you deserve.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-md"
              >
                <span className="font-display text-3xl font-bold text-primary-200">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Built to make you a smarter applicant
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
            Generic directories leave you guessing. ScholarPath AI tells you where you
            stand and what to do next.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex gap-4 rounded-lg border border-slate-200 bg-slate-50 p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global strip */}
      <section className="bg-primary-600">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center">
          <Globe className="h-10 w-10 text-primary-100" aria-hidden="true" />
          <h2 className="max-w-2xl text-balance text-2xl font-bold text-white md:text-3xl">
            Scholarships in the UK, US, Germany, Canada, Australia and beyond — verified
            for African students.
          </h2>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="border-white bg-white text-primary-600 hover:bg-primary-50"
          >
            <Link href="/find">Start Matching Now</Link>
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-slate-900">
                  {faq.question}
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} ScholarPath AI. Built for students.</p>
          <nav className="flex items-center gap-6" aria-label="Footer">
            <Link href="/login" className="hover:text-primary-600">
              Log in
            </Link>
            <Link href="/results" className="hover:text-primary-600">
              Scholarships
            </Link>
            <Link href="/dashboard" className="hover:text-primary-600">
              Dashboard
            </Link>
          </nav>
        </div>
      </footer>
    </>
  )
}
