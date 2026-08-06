import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces, JetBrains_Mono } from 'next/font/google'
import '@/app/globals.css'
import { SiteHeader } from '@/components/site-header'
import { cn } from '@/lib/utils'

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
})

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: {
    default: 'ScholarPath AI — AI Scholarship Copilot for African Students',
    template: '%s | ScholarPath AI',
  },
  description:
    'Upload your profile once. Get a personalized, verified, ranked shortlist of scholarships you actually qualify for — with a clear plan to apply and win.',
  keywords: [
    'scholarships',
    'scholarships for Nigerians',
    'scholarships for Africans',
    'study abroad',
    'funded masters',
    'PhD scholarships',
  ],
  openGraph: {
    title: 'ScholarPath AI',
    description:
      'Your AI scholarship copilot. Verified matches, honest fit scores, and a plan to apply and win.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563EB',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          dmSans.variable,
          fraunces.variable,
          jetBrainsMono.variable,
          'min-h-screen font-sans antialiased'
        )}
      >
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  )
}
