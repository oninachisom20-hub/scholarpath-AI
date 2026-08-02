# 24 — Tech Stack

> The complete technology stack for ScholarPath AI. Every tool is explained in full — what it is, why it was chosen over the alternatives, how it fits this specific product, how all pieces connect, and what the data flow looks like end to end.

---

## The One-Line Summary

```
Next.js 14  +  Tailwind CSS  +  Supabase  +  OpenAI API  +  Resend  +  Vercel
```

Frontend → Styling → Backend/Database/Auth → AI Engine → Email → Hosting

---

## Why The Stack Matters For A Designer

As a product designer, understanding the tech stack is not optional. It directly affects:

- **What you can design** — some interactions are cheap to build, others are expensive
- **Performance constraints** — how fast screens load on 3G in Lagos
- **Data constraints** — what information can realistically be shown on each screen
- **Loading states** — where skeletons and spinners are required (AI calls take 2–4 seconds)
- **Handoff quality** — developers will trust your specs more if you understand the system

---

## Full Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────────┐
│                          USER'S DEVICE                               │
│                                                                      │
│   Chrome / Safari / Firefox on Android phone or laptop              │
│                                                                      │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │              NEXT.JS REACT APPLICATION                      │   │
│   │                                                             │   │
│   │  Pages:  Landing → Profile Form → Results → Detail         │   │
│   │          Dashboard → Settings → Sign Up → Log In           │   │
│   │                                                             │   │
│   │  State:  Profile data, search results, bookmarks           │   │
│   │  Style:  Tailwind CSS + shadcn/ui components               │   │
│   └─────────────────────────────────────────────────────────────┘   │
└────────────────────────────┬─────────────────────────────────────────┘
                             │ HTTPS (all communication encrypted)
                             ▼
┌──────────────────────────────────────────────────────────────────────┐
│                      VERCEL (Hosting + CDN)                          │
│                                                                      │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │                 NEXT.JS SERVER LAYER                        │   │
│   │                                                             │   │
│   │  /api/match        → Scholarship matching engine           │   │
│   │  /api/readiness    → Readiness score calculation           │   │
│   │  /api/reality      → Reality check generation              │   │
│   │  /api/legitimacy   → Legitimacy verification               │   │
│   │  /api/reminders    → Deadline reminder trigger             │   │
│   │                                                             │   │
│   │  Server Actions:                                           │   │
│   │  saveBookmark()    → Direct Supabase write                 │   │
│   │  updateStatus()    → Direct Supabase write                 │   │
│   │  saveProfile()     → Direct Supabase write                 │   │
│   └──────────┬──────────────────┬──────────────────────────────┘   │
└──────────────┼──────────────────┼───────────────────────────────────┘
               │                  │
     ┌─────────▼──────┐   ┌──────▼────────┐   ┌───────────────────┐
     │   SUPABASE     │   │  OPENAI API   │   │     RESEND        │
     │                │   │               │   │                   │
     │  PostgreSQL    │   │  GPT-4o       │   │  Transactional    │
     │  Auth          │   │               │   │  emails           │
     │  Storage       │   │  Used for:    │   │                   │
     │  Edge Funcs    │   │  - Match      │   │  - Welcome        │
     │                │   │    explanations│   │  - Deadline       │
     │  Tables:       │   │  - Plain lang │   │    reminders      │
     │  profiles      │   │    requirements│   │  - Password reset │
     │  scholarships  │   │  - SOP coach  │   │                   │
     │  bookmarks     │   │    (Phase 2)  │   │  3,000 free/month │
     │  legitimacy    │   │               │   │                   │
     │  institutions  │   │  Cost managed │   │                   │
     └────────────────┘   │  by caching   │   └───────────────────┘
                          └───────────────┘
```

---

## Layer 1 — Frontend Framework: Next.js 14

### What It Is

Next.js is a React framework built by Vercel. It adds server-side rendering, file-based routing, API routes, and performance optimizations on top of React.

### Why Next.js Over Plain React

| Problem With Plain React | How Next.js Solves It |
|--------------------------|----------------------|
| Page renders blank until JavaScript loads — bad on slow connections | Server-Side Rendering (SSR) — HTML arrives pre-rendered, visible immediately |
| No SEO — Google cannot index JavaScript-only pages | SSR means Google sees full page content |
| No built-in routing — needs React Router | File-based routing — create a file, get a URL |
| No server code — cannot hide API keys | API Routes — server-side code with secrets safe |
| No image optimization — heavy images slow the app | Built-in `<Image>` component — auto-converts to WebP, lazy loads |

**The most important reason for ScholarPath AI:** Students in Nigeria using 3G connections. A plain React app ships a blank white screen until all JavaScript is downloaded, parsed, and executed. On a slow connection that can take 8+ seconds. Next.js sends a fully rendered HTML page that displays immediately — the user sees content in under 2 seconds even on 3G.

### Key Next.js Features Used

**App Router (Next.js 14)**
```
/app
  /page.tsx           → S-01 Landing Page
  /find
    /page.tsx         → S-02 Profile Step 1
    /academic
      /page.tsx       → S-03 Profile Step 2
    /preferences
      /page.tsx       → S-04 Profile Step 3
  /results
    /page.tsx         → S-05 Match Feed
  /scholarship
    /[id]
      /page.tsx       → S-06 Scholarship Detail
  /dashboard
    /page.tsx         → S-10 Deadline Tracker
  /api
    /match
      /route.ts       → POST /api/match
    /readiness
      /route.ts       → POST /api/readiness
```

**Server Components** (new in Next.js 13+)
- Scholarship data is fetched on the server before sending HTML to the browser
- The user receives a fully populated page — no loading spinner for initial content
- Sensitive data (like API keys) never reaches the browser

**Server Actions**
- Saving bookmarks, updating status, saving profile — all happen server-side
- No need to write API endpoints for simple database writes
- Type-safe from the UI component to the database

**Image Optimization**
```jsx
import Image from 'next/image'

// Automatically:
// - Converts to WebP format (smaller file size)
// - Lazy loads (only loads when scrolled into view)
// - Prevents layout shift (reserves space before load)
<Image src="/hero.png" width={800} height={600} alt="ScholarPath hero" />
```

### Why Not Remix, SvelteKit, or Nuxt

- **Remix** — Good framework but smaller ecosystem. Supabase and OpenAI integrations are better documented for Next.js
- **SvelteKit** — Excellent performance but requires learning Svelte syntax. The React ecosystem is larger for finding help
- **Nuxt** — Vue-based. React is more widely taught in Nigerian developer communities
- **Vite + React** — No SSR. Not suitable for a product that needs performance on slow connections

---

## Layer 2 — Styling: Tailwind CSS

### What It Is

Tailwind CSS is a utility-first CSS framework. Instead of writing CSS files, you apply pre-built classes directly in your HTML/JSX.

### Standard CSS vs Tailwind

**Standard CSS:**
```css
/* scholarships-card.css */
.scholarship-card {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  border: 1px solid #e2e8f0;
}
```

**Tailwind CSS:**
```jsx
<div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
  {/* scholarship card content */}
</div>
```

### Why Tailwind Wins For ScholarPath AI

**1. Enforces the design system automatically**

The 8px spacing system from the design system maps directly to Tailwind classes:
- `p-1` = 4px, `p-2` = 8px, `p-3` = 12px, `p-4` = 16px, `p-5` = 20px, `p-6` = 24px

Colors from the design system map to Tailwind tokens:
- `text-slate-700` = #334155, `bg-blue-600` = #2563EB

A developer cannot "accidentally" use `padding: 13px` because Tailwind does not have that class. This enforces the design system without a conversation.

**2. No unused CSS in production**

Tailwind removes any class not used in your code during build. The final CSS file is typically 5–15KB instead of hundreds of KB with a framework like Bootstrap.

**3. Responsive design is built in**

```jsx
// This card is full-width on mobile, half-width on tablet, one-third on desktop
<div className="w-full md:w-1/2 lg:w-1/3">
```

No media query files. Responsive behavior is written inline.

**4. Custom design tokens in config**

```javascript
// tailwind.config.js — maps design system to Tailwind
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#EFF6FF',
          600: '#2563EB',
          700: '#1D4ED8',
        },
        success: '#16A34A',
        warning: '#D97706',
        danger:  '#DC2626',
      },
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        display: ['Fraunces', 'serif'],
      },
      borderRadius: {
        'card': '12px',
        'modal': '16px',
      }
    }
  }
}
```

### Why Not CSS Modules, Styled Components, or Emotion

- **CSS Modules** — Good but verbose. Switching between JSX and CSS files slows development
- **Styled Components / Emotion** — CSS-in-JS adds JavaScript bundle weight. Bad for performance on 3G. Also harder to inspect in browser DevTools
- **Bootstrap / MUI** — Heavy, opinionated, hard to customize to match a specific design system

---

## Layer 3 — UI Components: shadcn/ui

### What It Is

shadcn/ui is a collection of accessible React components built on Radix UI primitives. Unlike traditional component libraries, it copies the component source code directly into your project — you own the code.

### Why shadcn/ui Over MUI, Ant Design, or Chakra UI

**The Problem With Heavy UI Libraries**

MUI ships 300+ components. Even if you use 20, you pay for all 300 in bundle size. And you fight their styling system to match your design.

**shadcn/ui Approach**

```bash
# You add only what you need
npx shadcn-ui@latest add button
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add select
```

The component source code appears in your `/components/ui/` folder. You own it. Customize it however you want.

**Accessibility Built In**

shadcn/ui is built on Radix UI primitives — the most accessibility-focused component library available. Every dropdown, dialog, and accordion handles:
- Keyboard navigation (Tab, Arrow keys, Enter, Escape)
- Screen reader announcements (ARIA attributes)
- Focus management (trapping focus in modals)
- Touch events

This handles a large part of the accessibility requirements from `20-accessibility-checklist.md` automatically.

**Components Used in ScholarPath AI**

| shadcn/ui Component | Used For |
|--------------------|---------|
| `Select` | Nationality dropdown, field of study, GPA scale |
| `Dialog` | Sign up prompt modal, confirmation dialogs |
| `Accordion` | FAQ section on landing page, expandable requirements |
| `Toast` | Bookmark saved, profile updated, errors |
| `Progress` | Onboarding step progress bar |
| `Badge` | Legitimacy badges, fit score badges |
| `Tabs` | Filter tabs on history screen |
| `Popover` | Tooltips for field explanations |
| `Sheet` | Mobile filter panel (slides up from bottom) |

---

## Layer 4 — Database and Backend: Supabase

### What It Is

Supabase is an open-source Firebase alternative built on PostgreSQL. It provides a full backend stack: relational database, authentication, file storage, edge functions, and real-time subscriptions.

### Why Supabase Is The Right Choice For ScholarPath AI

This decision was debated seriously — see the Supabase vs Firebase comparison in the conversation history. The summary:

**ScholarPath AI's data is relational.** Scholarships relate to institutions, eligibility rules, countries, requirements, and legitimacy scores. PostgreSQL handles this with simple JOIN queries. Firestore would require multiple round trips and client-side merging.

**The matching query in one SQL statement:**
```sql
SELECT
  s.id,
  s.name,
  s.deadline,
  s.coverage,
  i.name as institution_name,
  ls.status as legitimacy_status,
  ls.overall_score as legitimacy_score,
  (s.deadline::date - CURRENT_DATE) as days_remaining
FROM scholarships s
JOIN scholarship_countries sc ON s.id = sc.scholarship_id
JOIN legitimacy_scores ls ON s.id = ls.scholarship_id
JOIN institutions i ON s.institution_id = i.id
WHERE
  sc.country_code = $1              -- nationality filter
  AND $2 = ANY(s.degree_levels)     -- degree level filter
  AND s.deadline > NOW()            -- active only
  AND s.is_active = TRUE
  AND ls.status != 'likely_scam'    -- exclude scams
  AND (s.gpa_minimum IS NULL OR
       normalize_gpa(s.gpa_minimum, s.gpa_scale) <=
       normalize_gpa($3, $4))       -- GPA filter (normalized to same scale)
ORDER BY
  -- Fit score calculated inline
  (CASE WHEN $5 = ANY(s.fields) OR 'all' = ANY(s.fields) THEN 25 ELSE 0 END +
   CASE WHEN $1 = ANY(s.destinations) THEN 20 ELSE 10 END +
   ls.overall_score * 0.10) DESC
LIMIT 15;
```

In Firestore, this single query would require 4-6 separate API calls, client-side merging, and would cost significantly more per request.

### Supabase Services Used

**PostgreSQL Database**
- Stores all application data (see `26-database-schema.md` for full schema)
- Indexes on deadline, nationality, degree level for fast matching
- Stored functions for GPA normalization and timestamp management

**Supabase Auth**
```typescript
// Sign up with email
const { data, error } = await supabase.auth.signUp({
  email: 'tolu@example.com',
  password: 'securepassword',
  options: {
    data: { full_name: 'Tolu Adeyemi' }
  }
});

// Sign in with Google
const { data, error } = await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: {
    redirectTo: 'https://scholarpath.ai/dashboard'
  }
});

// Get current user
const { data: { user } } = await supabase.auth.getUser();
```

**Row Level Security (RLS)**
The most important Supabase feature for ScholarPath AI. It ensures users can only access their own data — at the database level, not the application level.

```sql
-- Users can ONLY see their own bookmarks
-- Even if someone bypasses the API, they cannot read another user's data
CREATE POLICY "Users can read own bookmarks"
  ON bookmarks FOR SELECT
  USING (auth.uid() = user_id);
```

This means:
- If a developer makes a bug in the application code that queries all bookmarks, RLS still blocks it
- No user can ever see another user's saved scholarships, profile, or documents

**Supabase Storage**
For CV and transcript uploads:
```typescript
// Upload a file (user-scoped bucket)
const { data, error } = await supabase.storage
  .from('user-documents')
  .upload(`${userId}/cv.pdf`, file, {
    contentType: 'application/pdf',
    upsert: true
  });

// Get a signed URL (expires in 1 hour)
const { data } = await supabase.storage
  .from('user-documents')
  .createSignedUrl(`${userId}/cv.pdf`, 3600);
```

Files are:
- Stored in user-scoped folders (users cannot access each other's files)
- Access controlled by RLS policies
- Automatically encrypted at rest by Supabase

**Supabase Edge Functions**
Used for scheduled tasks that run without a user triggering them:
- Daily deadline check — sends reminders for scholarships due in 30, 14, 7, 2 days
- Weekly legitimacy re-verification — re-checks scholarship legitimacy
- Daily dead-link detection — marks scholarships with broken URLs

```typescript
// Scheduled function (runs daily at 8am UTC)
// supabase/functions/deadline-reminders/index.ts
Deno.serve(async () => {
  // Find all bookmarks with deadlines in 30, 14, 7, or 2 days
  const { data: upcoming } = await supabase
    .from('bookmarks')
    .select(`
      id, user_id,
      scholarship:scholarships(name, deadline),
      profile:profiles(email)
    `)
    .in('days_remaining', [30, 14, 7, 2])
    .eq('status', 'not_started', 'in_progress', 'documents_ready');

  // Send reminder email for each
  for (const bookmark of upcoming) {
    await sendDeadlineReminder(bookmark);
  }
});
```

---

## Layer 5 — AI Engine: OpenAI API (GPT-4o)

### What It Is

OpenAI's GPT-4o is a large language model (LLM) accessible via API. It takes text input and produces text output — used in ScholarPath AI for three specific, bounded tasks.

### What GPT-4o Does In ScholarPath AI

**Task 1 — Match Explanations ("Why this matched")**

The database handles the actual filtering and scoring. GPT-4o generates the human-readable explanation.

```typescript
const explanation = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [
    {
      role: "system",
      content: `You are a concise scholarship advisor. Write exactly 2 sentences 
      explaining why a student matches a scholarship. Be specific about their 
      GPA, nationality, and field. Never use words like "perfect" or "ideal".`
    },
    {
      role: "user",
      content: JSON.stringify({
        student: {
          nationality: "Nigerian",
          degree: "Masters in Computer Science",
          gpa: "3.8/5.0"
        },
        scholarship: {
          name: "DAAD Scholarship",
          requirements: "Nigerian applicants, Masters level, GPA 3.5+ on 5.0 scale, STEM field"
        }
      })
    }
  ],
  max_tokens: 80  // Keep it short
});
```

**Output:** `"Your Nigerian nationality and Computer Science background align with DAAD's eligibility criteria. Your 3.8 GPA exceeds their 3.5 minimum, making you a competitive applicant."`

**Task 2 — Plain Language Requirements**

Scholarship requirements are often written in dense legal or academic language. GPT-4o rewrites them for clarity.

```typescript
const plainLanguage = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [
    {
      role: "system",
      content: `Rewrite this scholarship requirement in plain English for a Nigerian 
      university student. Use simple words. Maximum 20 words. No jargon.`
    },
    {
      role: "user",
      content: "Applicants must demonstrate evidence of academic excellence as 
      attested by their cumulative grade point average not below 3.5 on a 5.0 
      grading scale or its equivalent in other grading systems."
    }
  ],
  max_tokens: 40
});
```

**Output:** `"Your overall university grades must be 3.5 or above on a 5.0 scale."`

**Task 3 — SOP Coach (Phase 2)**

```typescript
const feedback = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [
    {
      role: "system",
      content: `You are reviewing a scholarship essay for ${scholarshipName}. 
      This scholarship prioritizes: ${scholarshipValues}.
      Give 3 specific, actionable improvements. Be direct. No generic advice.`
    },
    {
      role: "user",
      content: userEssayDraft
    }
  ],
  max_tokens: 300
});
```

### Cost Management

OpenAI charges per token (roughly per word). To keep costs manageable:

```typescript
// Cache all AI-generated content
// If the same student profile + scholarship combination has been seen before,
// return the cached explanation instead of calling OpenAI again

const cacheKey = hash(`${profileId}-${scholarshipId}`);
const cached = await supabase
  .from('match_cache')
  .select('explanation')
  .eq('cache_key', cacheKey)
  .gt('expires_at', new Date().toISOString())
  .single();

if (cached.data) {
  return cached.data.explanation; // No OpenAI call needed
}

// Only call OpenAI if not cached
const explanation = await callOpenAI(profile, scholarship);
await cacheExplanation(cacheKey, explanation);
```

**Estimated monthly cost at scale:**
- 10,000 new matches per month (uncached) × $0.001 per match ≈ $10/month
- Most matches are cached after the first generation

### Why GPT-4o Over GPT-3.5, Claude, or Gemini

| Model | Reason |
|-------|--------|
| GPT-4o | Best quality for scholarship-specific reasoning. Fast (1-2 seconds). Cost-effective with caching. |
| GPT-3.5-turbo | Cheaper but lower quality explanations. May generate inaccurate eligibility reasoning. |
| Claude (Anthropic) | Excellent quality but slightly more expensive and less widely documented in Next.js tutorials. |
| Gemini (Google) | Good alternative but OpenAI has stronger ecosystem and more predictable output format. |

---

## Layer 6 — Email: Resend

### What It Is

Resend is a modern transactional email service with a developer-friendly API. Used for all automated emails ScholarPath AI sends.

### Why Resend Over SendGrid, Mailgun, or AWS SES

| Factor | Resend | SendGrid | Mailgun | AWS SES |
|--------|--------|----------|---------|---------|
| API simplicity | Very simple | Complex | Moderate | Complex |
| Setup time | Minutes | Hours | Hours | Days |
| Free tier | 3,000/month | 100/day | 100/day | $0.10/1000 |
| React Email | Built-in | No | No | No |
| Documentation | Excellent | Good | Good | Technical |

**The key feature: React Email integration**

Email templates are written as React components:

```tsx
// emails/deadline-reminder.tsx
import { Html, Body, Heading, Text, Button } from '@react-email/components';

export function DeadlineReminderEmail({
  studentName,
  scholarshipName,
  daysRemaining,
  actionPlanUrl
}: Props) {
  return (
    <Html>
      <Body style={{ fontFamily: 'DM Sans, sans-serif' }}>
        <Heading>
          {daysRemaining} days until {scholarshipName} closes
        </Heading>
        <Text>
          Hi {studentName}, your deadline is approaching.
          Here is your action plan:
        </Text>
        <Button href={actionPlanUrl}>
          View My Action Plan
        </Button>
      </Body>
    </Html>
  );
}
```

**Sending the email:**
```typescript
await resend.emails.send({
  from: 'reminders@scholarpath.ai',
  to: student.email,
  subject: `${daysRemaining} days left — ${scholarshipName}`,
  react: DeadlineReminderEmail({
    studentName: student.name,
    scholarshipName: scholarship.name,
    daysRemaining,
    actionPlanUrl: `https://scholarpath.ai/dashboard`
  })
});
```

### Emails Sent by ScholarPath AI

| Email | Trigger | Template |
|-------|---------|----------|
| Welcome | New account created | `WelcomeEmail` |
| Email verification | Signup (Supabase built-in) | Supabase default |
| Deadline reminder — 30 days | Scheduled daily check | `DeadlineReminderEmail` |
| Deadline reminder — 14 days | Scheduled daily check | `DeadlineReminderEmail` |
| Deadline reminder — 7 days | Scheduled daily check | `DeadlineUrgentEmail` |
| Deadline reminder — 2 days | Scheduled daily check | `DeadlineUrgentEmail` |
| Password reset | User request (Supabase built-in) | Supabase default |

---

## Layer 7 — Hosting: Vercel

### What It Is

Vercel is a cloud platform for deploying web applications. It is built by the same team that created Next.js, so integration is seamless.

### Why Vercel Over AWS, Netlify, or DigitalOcean

**AWS (EC2, Amplify):**
- Powerful but complex to configure
- Requires DevOps knowledge to set up properly
- Overkill for an MVP

**Netlify:**
- Good platform but Next.js 14's App Router features (Server Actions, Server Components) work better on Vercel
- Some Next.js features require specific Vercel infrastructure

**DigitalOcean / Railway:**
- Good for containers but requires more manual setup
- No automatic CDN configuration

**Vercel wins because:**
1. Zero configuration for Next.js — push to GitHub, it's live
2. Global CDN — the app is served from the closest server to each user (important for Nigerian users — served from Africa-region nodes)
3. Preview deployments — every pull request gets a unique URL for testing before going live
4. Automatic HTTPS — SSL certificates managed automatically
5. Edge Network — API routes run close to the user, reducing latency
6. Free tier covers all MVP needs

### Deployment Pipeline

```
Developer writes code locally
        │
        ▼
git push origin main
        │
        ▼
Vercel detects push via GitHub webhook
        │
        ▼
Vercel runs: npm run build (next build)
        │
        ├── Build fails → Email notification, deployment blocked
        │
        └── Build passes
                │
                ▼
        Deploy to production
                │
                ▼
        Invalidate CDN cache globally
                │
                ▼
        New version live worldwide in ~60 seconds
```

**Environment variables** are set in Vercel dashboard — not in code:
```
NEXT_PUBLIC_SUPABASE_URL         = (Supabase project URL)
NEXT_PUBLIC_SUPABASE_ANON_KEY    = (Supabase public key)
SUPABASE_SERVICE_ROLE_KEY        = (NEVER expose — server only)
OPENAI_API_KEY                   = (NEVER expose — server only)
RESEND_API_KEY                   = (NEVER expose — server only)
```

---

## Layer 8 — Monitoring: PostHog + Sentry

### PostHog (Analytics)

**What it tracks:**
```typescript
// Every significant user action is tracked
posthog.capture('profile_completed', {
  time_taken_seconds: 180,
  has_language_score: false,
  has_cv_upload: false
});

posthog.capture('match_results_viewed', {
  result_count: 7,
  top_fit_score: 87
});

posthog.capture('scholarship_bookmarked', {
  scholarship_id: 'sch_daad_001',
  fit_score: 87,
  legitimacy_status: 'verified'
});

posthog.capture('signup_completed', {
  source: 'bookmark_prompt', // where signup was triggered
  scholarships_saved: 1
});
```

**Why this matters for design:**
PostHog shows exactly where users drop off in the profile form. If 80% of users complete Step 1 and 2 but only 40% complete Step 3 — the designer knows Step 3 has a problem and can fix it.

### Sentry (Error Tracking)

**What it catches:**
- JavaScript errors in the browser (with full stack trace)
- API route failures on the server
- Slow API calls (performance monitoring)
- Which user encountered which error (for debugging)

```typescript
// Any uncaught error is automatically captured
// But you can also capture errors manually with context
try {
  const matches = await fetchScholarshipMatches(profile);
} catch (error) {
  Sentry.captureException(error, {
    user: { id: userId },
    extra: { profile, screen: 'match-results' }
  });
}
```

---

## Complete Stack Summary Table

| Category | Technology | Version | Why This One |
|----------|-----------|---------|-------------|
| Frontend Framework | Next.js | 14 (App Router) | SSR for 3G performance, file-based routing, API routes |
| UI Library | React | 18 | Component model, largest ecosystem |
| Type Safety | TypeScript | 5 | Catches bugs before users see them |
| Styling | Tailwind CSS | 3 | Enforces design system, no runtime cost, responsive |
| UI Components | shadcn/ui | Latest | Accessible, customizable, Tailwind-compatible |
| Database | Supabase (PostgreSQL) | Latest | Relational data model fits scholarships perfectly |
| Authentication | Supabase Auth | Latest | Email + Google OAuth, RLS integration |
| File Storage | Supabase Storage | Latest | User-scoped, encrypted, integrated with auth |
| Scheduled Jobs | Supabase Edge Functions | Latest | Deadline reminders, legitimacy re-checks |
| AI / NLP | OpenAI API (GPT-4o) | Latest | Best quality for scholarship explanations |
| Email | Resend | Latest | Simplest API, React Email templates, best free tier |
| Hosting + CDN | Vercel | Latest | Zero-config Next.js deployment, global CDN |
| Analytics | PostHog | Latest | Open-source, GDPR-compliant, funnel analysis |
| Error Tracking | Sentry | Latest | Real-time error capture with user context |
| Package Manager | pnpm | Latest | Faster than npm, efficient disk usage |
| Version Control | Git + GitHub | Latest | Industry standard, triggers Vercel deployments |
| Language | TypeScript | 5 | Type safety everywhere |

---

## Performance Budget

These are the performance targets the tech stack must meet:

| Metric | Target | How It's Achieved |
|--------|--------|------------------|
| First Contentful Paint | < 1.5s | SSR — HTML arrives pre-rendered |
| Largest Contentful Paint | < 2.5s | Image optimization, CDN |
| Time To Interactive | < 3.5s on 3G | Small JS bundle (Tailwind purge) |
| Scholarship feed load | < 4s | PostgreSQL indexes, result caching |
| API route (non-AI) | < 300ms | Supabase connection pooling |
| API route (AI-powered) | < 5s | GPT-4o fast inference, caching |
| Initial JS bundle | < 200KB | Tree shaking, dynamic imports |

---

## Security Model

| Attack Vector | Protection Mechanism |
|--------------|---------------------|
| Exposed API keys | Server-only env vars — never in browser bundle |
| Unauthorized data access | Supabase Row Level Security — database-level enforcement |
| SQL injection | Supabase uses parameterized queries automatically |
| XSS attacks | React escapes HTML by default |
| CSRF attacks | Next.js Server Actions include CSRF tokens |
| File upload abuse | Type validation + 5MB limit + Supabase virus scanning |
| Brute force login | Supabase Auth rate limits — 5 attempts per 15 minutes |
| Data in transit | HTTPS everywhere — enforced by Vercel |
| Data at rest | Supabase AES-256 encryption |
| User data isolation | RLS policies — users cannot access each other's data |

---

## What This Stack Costs

### Development (Free)
- Next.js: Free (open source)
- Tailwind CSS: Free (open source)
- shadcn/ui: Free (open source)
- Supabase Free tier: 500MB database, 1GB storage, 50,000 monthly active users
- Vercel Free tier: 100GB bandwidth, unlimited deployments
- PostHog Free tier: 1 million events/month
- Sentry Free tier: 5,000 errors/month

**MVP launch cost: $0/month**

### Growth (500 daily active users)
- Supabase Pro: $25/month
- Vercel Pro: $20/month (if bandwidth exceeded)
- Resend: $20/month (if over 3,000 emails)
- OpenAI API: ~$15/month (with caching)
- PostHog: Free (under 1M events)
- Sentry: Free

**Estimated monthly cost at 500 DAU: ~$80/month**

