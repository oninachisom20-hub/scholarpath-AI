# 29 — Monetization Strategy

> Complete revenue model for ScholarPath AI. Three tiers, Paystack integration, feature gating logic, implementation order, and revenue projections.

---

## The Golden Rule

> **Never charge for the core value. Charge for the upgrade.**

The core value of ScholarPath AI is: find scholarships you qualify for and know if they are real. That must always be free. The moment you put that behind a paywall you lose 90% of your users before they ever experience the product.

What you charge for is everything that helps the student **win** — not just find.

---

## Who Will Pay

| User Type | Will Pay? | Why |
|-----------|----------|-----|
| Casual browser — just looking | No | No commitment yet |
| Active searcher — found matches | Maybe | Sees value, not yet committed |
| Serious applicant — deadline set | **Yes** | Has skin in the game |
| Student who found matches and wants to win | **Yes** | Outcome matters deeply |
| Parent paying for child | **Yes** | High stakes, willing to invest |
| Student on scholarship stipend | Maybe | Depends on price point |

**Your paying user is the serious applicant** — someone who has found scholarships they want and now needs help winning them. Every premium feature must be designed for that person.

---

## The Three-Tier Model

```
┌─────────────────┬──────────────────┬───────────────────────┐
│      FREE       │   SCHOLAR PRO    │     INSTITUTION       │
│    ₦0/month     │  ₦2,500/month    │    ₦50,000/month      │
│                 │    (~$3 USD)     │      (~$60 USD)        │
├─────────────────┼──────────────────┼───────────────────────┤
│ For students    │ For serious      │ For universities,     │
│ who want to     │ applicants who   │ NGOs, and corporates  │
│ find            │ want to win      │                       │
└─────────────────┴──────────────────┴───────────────────────┘
```

---

## Tier 1 — Free (Always Free)

These features build trust and demonstrate value. A student who finds 7 matching verified scholarships is already sold on the product. The free tier earns the right to offer an upgrade.

### What Is Free Forever

| Feature | Free Limit |
|---------|-----------|
| Profile setup and scholarship matching | Unlimited |
| Eligibility fit score | Unlimited |
| Legitimacy score and verification | Unlimited |
| Scholarship detail pages | Unlimited |
| Save scholarships | Up to 3 only |
| Basic deadline tracker | Countdown only — no action plan |
| Reality check | Probability label only (Strong Fit / Moderate / Reach) |
| Sign up and account | Always free |
| Search and discover | Unlimited |
| Notification permission | Unlimited |

### Why These Are Free

- **Matching and legitimacy** — core product promise. Charging for this kills growth
- **3 scholarship saves** — enough to experience the tracker but not enough for a serious applicant
- **Basic reality check label** — enough to understand position, not enough to strategize
- **Countdown only** — enough to feel urgency, not enough to act on it

---

## Tier 2 — Scholar Pro (₦2,500/month)

This is the main revenue driver. Priced at what a Nigerian student can afford — roughly the cost of a data subscription.

### Pro Feature 1 — Unlimited Saves

**Free:** Save up to 3 scholarships
**Pro:** Save unlimited scholarships

**Why it works:**
A serious applicant applies to 8–12 scholarships per cycle. After hitting the 3-scholarship limit they feel the pain immediately and upgrade. This is the classic freemium trigger — a hard limit on a feature they already use and love.

**Conversion trigger:**
When free user tries to save their 4th scholarship, show upgrade bottom sheet:
> *"You've reached your 3-scholarship limit. Scholar Pro gives you unlimited saves and never lets you miss a deadline."*

---

### Pro Feature 2 — AI SOP Coach

**Free:** No essay help
**Pro:** Scholarship-specific Statement of Purpose coaching

**What it does:**
- Student pastes their SOP draft into a text field
- AI analyzes it against that specific scholarship's stated values and priorities
- Returns 3–5 specific, actionable improvement suggestions
- Shows keyword alignment score ("sustainability — missing", "innovation — present")
- Highlights weak sections with targeted rewrites
- Compares tone against winning essay patterns for that scholarship

**Why it is the most valuable Pro feature:**
No other platform offers scholarship-specific essay feedback. Generic tools (Grammarly, ChatGPT) give generic advice. ScholarPath AI knows what the DAAD scholarship values and tells you whether your essay speaks to those values specifically. This is the feature that directly causes students to win.

**Gating approach:**
Free users see the SOP Coach button on every scholarship detail page. Tapping it shows a preview — the first piece of feedback blurred. Underneath: *"Upgrade to Scholar Pro to see your full essay analysis."*

---

### Pro Feature 3 — Full Reality Check Data

**Free:** Probability label only ("Moderate Fit")
**Pro:** Full comparison table with:
- Your GPA vs. average recipient GPA
- Acceptance rate (e.g., 0.8%)
- Annual applicant count
- Nationality breakdown of past winners
- Most common fields among winners
- Specific gap analysis with improvement suggestions

**Why it works:**
The label is enough to understand your general position. The full data is what a serious applicant needs to decide how much time and energy to invest in each scholarship. It is a natural upgrade from the teaser they see for free.

---

### Pro Feature 4 — Advanced Deadline Tracker with Backwards Action Plan

**Free:** Countdown timer only
**Pro:** Full backwards action plan — auto-generated timeline with specific milestones based on the exact deadline date and the student's readiness score

**Example output for a 47-day deadline:**
```
Today:   Request recommendation letters from your supervisor
Day 7:   Request official transcript from your institution
Day 14:  Complete CV and update it for this scholarship
Day 21:  Complete first draft of Statement of Purpose
Day 30:  Get SOP reviewed and revised
Day 35:  Compile all documents into one folder
Day 42:  Final review and proofreading pass
Day 45:  Submit — 2 days before deadline
```

**Why it works:**
Students who are serious about applying need the action plan. It saves hours of planning and removes the anxiety of not knowing what to do next. The free user sees the deadline and feels urgency. The Pro user gets a step-by-step plan to meet it.

---

### Pro Feature 5 — Application Document Checklist

**Free:** Requirements list (read only, no tracking)
**Pro:** Interactive document checklist per scholarship:
- Check off items as they are completed
- Upload documents directly into the app
- Track document readiness as a percentage
- See which documents are missing across all saved scholarships in one view

**Why it works:**
Managing documents for 8–12 scholarship applications simultaneously is genuinely painful. A student applying to multiple scholarships will use this every single day. It is a high-retention feature — once a student has built their document checklist they will not leave.

---

### Pro Feature 6 — Priority Deadline Reminders

**Free:** Email reminders at 14 days and 2 days before deadline
**Pro:**
- Email + push notifications at 30, 14, 7, and 2 days
- Custom reminder — student sets their own alert date
- "Start today" reminder when action plan says to begin a specific task
- WhatsApp reminder option (Nigeria-specific behavior)

**Why it works:**
Free reminders are enough to know a deadline exists. Pro reminders are enough to actually never miss one. The student who is serious enough to be tracking 8 scholarships will upgrade for this peace of mind.

---

### Pro Feature 7 — Scholarship Comparison Tool

**Free:** View scholarships individually only
**Pro:** Compare 2–3 scholarships side by side:
- Requirements compared column by column
- Coverage type comparison
- Readiness score per scholarship
- Reality check label per scholarship
- Competitiveness ranking
- "Which should I focus on?" AI recommendation

**Why it works:**
Choosing which scholarship to invest the most effort in is a genuinely hard decision. Side-by-side comparison makes it easy and fast. Casual users do not need this. Serious applicants with 6+ saved scholarships love it.

---

### Pro Summary Table

| Feature | Free | Pro |
|---------|------|-----|
| Scholarship matching | ✓ Unlimited | ✓ Unlimited |
| Legitimacy score | ✓ All | ✓ All |
| Save scholarships | 3 max | ✓ Unlimited |
| Deadline tracker | Countdown only | ✓ Full action plan |
| Reality check | Label only | ✓ Full data table |
| SOP Coach | ✗ | ✓ Scholarship-specific |
| Document checklist | ✗ | ✓ Interactive + upload |
| Deadline reminders | 14 days + 2 days | ✓ 30/14/7/2 + custom |
| Comparison tool | ✗ | ✓ Side by side |
| Priority support | ✗ | ✓ 24hr response |
| Pro badge on profile | ✗ | ✓ |

---

## Tier 3 — Institution (₦50,000/month)

This is the B2B revenue stream. Longer sales cycles but much higher value per customer.

### Target Customers

| Customer Type | Use Case | Budget Level |
|-------------|---------|-------------|
| Nigerian university career services | Give students Pro access, track applications | Medium |
| NGOs supporting international education | Help scholarship recipients find more funding | Medium |
| Corporate scholarship programs | Banks, telecoms managing their own scholarship applicants | High |
| Secondary schools | Preparing A-level students for university scholarships | Low-Medium |
| Study abroad consultancies | Professional advisors managing multiple student clients | Medium |

### What Institutions Get

- **Bulk student accounts** — give 50–500 students Pro access under one plan
- **Admin dashboard** — see which students are applying, their readiness scores, deadline status
- **Custom scholarship feed** — add organization-specific scholarships only their students see
- **Progress reports** — cohort analytics showing how many students are on track
- **Branded experience** — "Powered by ScholarPath AI" with institution logo
- **API access** — embed scholarship matching in their own portal or app
- **Dedicated account manager** — human support for institution onboarding
- **Custom reminders** — send institution-branded deadline reminders to their students

### Why Institutions Pay

A university career services office that can tell students "use this tool and find funding" while tracking their progress is providing a service they currently cannot offer. An NGO that funds 50 students per year wants to help those students find additional funding. The value is measurable and the budget exists at institutional level.

---

## How To Gate Features Without Annoying Free Users

Most products get this wrong. They either hide features completely (users do not know what they are missing) or block aggressively (users get annoyed and leave).

**The Right Approach: Show → Tease → Gate**

```
SHOW:    The feature is visible to all users
TEASE:   Free user sees partial value
GATE:    Full access requires Pro

Example — SOP Coach:

Step 1: Free user sees "SOP Coach" button on scholarship detail
Step 2: They tap it and land on the SOP Coach screen
Step 3: They see the interface and a blurred preview of their first piece of feedback
Step 4: Below the blur: "Upgrade to Scholar Pro to unlock your full essay analysis"
Step 5: One tap to upgrade via Paystack
```

**Why show-tease-gate works:**
- User understands what they are paying for before paying
- They experience partial value which makes the upgrade feel like a completion, not a gamble
- The upgrade decision is easy because they already want the specific thing

### Gating Copy Per Feature

| Feature | Free user sees | Gate message |
|---------|---------------|-------------|
| 4th save attempt | Upgrade sheet | "You've saved 3 scholarships. Scholar Pro gives you unlimited saves." |
| SOP Coach | Blurred feedback | "See your full essay analysis — upgrade to Scholar Pro" |
| Full reality check | Label only | "See the full data on past winners — upgrade to Scholar Pro" |
| Action plan | "Pro feature" lock icon | "Get your step-by-step action plan — upgrade to Scholar Pro" |
| Comparison tool | "Compare" button greyed | "Compare scholarships side by side — upgrade to Scholar Pro" |
| Document checklist | Read-only list | "Track and upload your documents — upgrade to Scholar Pro" |
| Extra reminders | Settings locked rows | "Set reminders at 30, 14, 7, and 2 days — upgrade to Scholar Pro" |

---

## Payment Integration — Paystack

### Why Paystack Over Stripe

| Factor | Paystack | Stripe |
|--------|---------|--------|
| Nigerian card support | Native | Limited |
| Bank transfer support | Yes (popular in Nigeria) | No |
| USSD payment | Yes | No |
| Transaction fees | 1.5% + ₦100 (capped at ₦2,000) | 2.9% + $0.30 |
| Setup complexity | Simple | Complex for Nigeria |
| Student familiarity | Very high | Low |
| Naira settlement | Native | Requires conversion |

Nigerian students and their parents all know Paystack. It accepts cards, bank transfers, and USSD — all common payment methods in Nigeria.

### Paystack Implementation

```javascript
// Frontend — Initialize payment when user taps upgrade
function initiateUpgrade(user) {
  const handler = PaystackPop.setup({
    key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
    email: user.email,
    amount: 250000, // ₦2,500 in kobo (Paystack uses kobo)
    currency: 'NGN',
    ref: `SP-${Date.now()}-${user.id}`, // unique reference
    metadata: {
      user_id: user.id,
      plan: 'scholar_pro',
      custom_fields: [
        {
          display_name: "Plan",
          variable_name: "plan",
          value: "Scholar Pro Monthly"
        }
      ]
    },
    callback: function(response) {
      // Payment completed on Paystack side
      // Verify server-side before activating
      verifyAndActivate(response.reference);
    },
    onClose: function() {
      // User closed modal without paying — do nothing
      console.log('Payment cancelled');
    }
  });

  handler.openIframe();
}

// Frontend — Verify and activate after payment
async function verifyAndActivate(reference) {
  const response = await fetch('/api/payments/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reference })
  });

  const data = await response.json();

  if (data.success) {
    // Update local state to pro
    updateUserPlan('pro');
    showSuccessMessage();
    redirectToDashboard();
  }
}
```

```javascript
// Backend API Route — /api/payments/verify
// CRITICAL: Always verify server-side — never trust client confirmation

export async function POST(request) {
  const { reference } = await request.json();
  const user = await getAuthenticatedUser();

  // 1. Verify payment with Paystack API
  const paystackResponse = await fetch(
    `https://api.paystack.co/transaction/verify/${reference}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
      }
    }
  );

  const paymentData = await paystackResponse.json();

  // 2. Check payment was successful and amount is correct
  if (
    paymentData.data.status === 'success' &&
    paymentData.data.amount === 250000 && // ₦2,500 in kobo
    paymentData.data.metadata.user_id === user.id
  ) {
    // 3. Activate Pro plan in database
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + 1);

    await supabase
      .from('subscriptions')
      .upsert({
        user_id: user.id,
        plan: 'pro',
        status: 'active',
        paystack_reference: reference,
        started_at: new Date().toISOString(),
        expires_at: expiresAt.toISOString(),
        amount_paid: 250000
      });

    // 4. Update profile plan flag
    await supabase
      .from('profiles')
      .update({ plan: 'pro' })
      .eq('id', user.id);

    // 5. Send welcome to Pro email
    await sendProWelcomeEmail(user.email, user.full_name);

    return Response.json({ success: true });
  }

  return Response.json({ success: false, error: 'Payment verification failed' });
}
```

### Subscription Renewal

```javascript
// Paystack webhook — fires when subscription renews or fails
// Set up at: https://dashboard.paystack.com/#/settings/developer

export async function POST(request) {
  const body = await request.text();
  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY)
    .update(body)
    .digest('hex');

  // Verify webhook is actually from Paystack
  if (hash !== request.headers.get('x-paystack-signature')) {
    return Response.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(body);

  switch (event.event) {
    case 'charge.success':
      // Renewal successful — extend expiry by 1 month
      await extendSubscription(event.data.metadata.user_id);
      break;

    case 'subscription.disable':
      // Subscription cancelled or payment failed
      await downgradeToFree(event.data.metadata.user_id);
      break;
  }
}
```

---

## Database Tables For Monetization

```sql
-- Subscriptions table
CREATE TABLE subscriptions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan                TEXT NOT NULL CHECK (plan IN ('free', 'pro', 'institution')),
  status              TEXT NOT NULL CHECK (status IN ('active', 'expired', 'cancelled', 'past_due')),
  paystack_reference  TEXT,
  paystack_customer_id TEXT,
  paystack_plan_code  TEXT,
  amount_paid         INTEGER,                    -- in kobo
  started_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at          TIMESTAMPTZ,
  cancelled_at        TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Payment history table
CREATE TABLE payment_history (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id),
  amount              INTEGER NOT NULL,           -- in kobo
  currency            TEXT NOT NULL DEFAULT 'NGN',
  status              TEXT NOT NULL,              -- success | failed | pending
  paystack_reference  TEXT UNIQUE NOT NULL,
  plan                TEXT NOT NULL,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Institution accounts table
CREATE TABLE institution_accounts (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                TEXT NOT NULL,
  type                TEXT NOT NULL CHECK (type IN ('university', 'ngo', 'corporate', 'school', 'consultancy')),
  admin_user_id       UUID NOT NULL REFERENCES auth.users(id),
  seat_limit          INTEGER NOT NULL DEFAULT 100,
  seats_used          INTEGER NOT NULL DEFAULT 0,
  plan_status         TEXT NOT NULL DEFAULT 'active',
  branding_logo_url   TEXT,
  custom_scholarships BOOLEAN NOT NULL DEFAULT FALSE,
  api_access          BOOLEAN NOT NULL DEFAULT FALSE,
  subscription_id     UUID REFERENCES subscriptions(id),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Institution members (students under an institution account)
CREATE TABLE institution_members (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id      UUID NOT NULL REFERENCES institution_accounts(id),
  user_id             UUID NOT NULL REFERENCES auth.users(id),
  added_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (institution_id, user_id)
);

-- SOP drafts (Pro feature)
CREATE TABLE sop_drafts (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scholarship_id      UUID NOT NULL REFERENCES scholarships(id),
  draft_text          TEXT NOT NULL,
  feedback            JSONB,                      -- AI feedback stored as JSON
  overall_score       INTEGER,
  version             INTEGER NOT NULL DEFAULT 1,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Application documents (Pro feature)
CREATE TABLE application_documents (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scholarship_id      UUID NOT NULL REFERENCES scholarships(id),
  document_type       TEXT NOT NULL,              -- transcript | cv | sop | recommendation_1 | recommendation_2
  status              TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'complete')),
  file_url            TEXT,
  notes               TEXT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, scholarship_id, document_type)
);
```

---

## Plan Check Helper Function

```typescript
// utils/plan.ts
// Use this everywhere you need to check if a user has Pro access

export async function getUserPlan(userId: string): Promise<'free' | 'pro' | 'institution'> {
  const { data } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', userId)
    .single();

  return data?.plan || 'free';
}

export async function isPro(userId: string): Promise<boolean> {
  const plan = await getUserPlan(userId);
  return plan === 'pro' || plan === 'institution';
}

// Usage in API routes
export async function POST(request) {
  const user = await getAuthenticatedUser();
  const userIsPro = await isPro(user.id);

  if (!userIsPro) {
    return Response.json(
      {
        error: 'Pro feature',
        message: 'This feature requires Scholar Pro',
        upgrade_url: '/upgrade'
      },
      { status: 403 }
    );
  }

  // Pro feature logic here
}
```

---

## Implementation Order

Build premium features in this exact order — each phase unlocks revenue before the next:

### Phase 1 — Week 1: Soft Paywall (Fastest Revenue)

```
1. Add plan column to profiles table (free / pro / institution)
2. Add subscriptions table
3. Add bookmarks_limit logic (3 for free, unlimited for pro)
4. Build upgrade bottom sheet component
5. Integrate Paystack payment popup
6. Build /api/payments/verify endpoint
7. Set up Paystack webhook endpoint
8. Test full payment flow end to end
9. Deploy

Revenue starts: Immediately after launch
```

### Phase 2 — Weeks 2–3: SOP Coach (Highest Value)

```
1. Build SOP input screen in Figma → implement
2. Build OpenAI prompt with scholarship context
3. Build feedback display component
4. Add Pro gate with tease/blur preview
5. Store drafts in sop_drafts table
6. Test with real scholarship + real essay draft
7. Deploy

Revenue impact: Biggest single feature for conversion
```

### Phase 3 — Week 4: Advanced Tracker + Documents

```
1. Build backwards action plan generator
2. Build document checklist UI per scholarship
3. Add file upload to Supabase Storage
4. Build document readiness % calculator
5. Gate both behind Pro check
6. Deploy
```

### Phase 4 — Week 5: Comparison Tool + Full Reality Check

```
1. Build comparison screen (2–3 scholarships side by side)
2. Add "Compare" button to scholarship cards (Pro only)
3. Unlock full reality check data table for Pro
4. Deploy
```

### Phase 5 — Month 2+: Institution Tier

```
1. Build admin dashboard for institution accounts
2. Build bulk invite system (CSV upload of student emails)
3. Build institution branding settings
4. Build cohort analytics dashboard
5. Sales outreach to universities and NGOs
6. Deploy
```

---

## Upgrade Flow — Screen by Screen

### Upgrade Prompt Bottom Sheet

Shown when free user hits any Pro gate:

```
┌─────────────────────────────────────────────┐
│              ── (sheet handle)              │
│                                             │
│         ⭐ Scholar Pro                      │
│         ₦2,500/month                        │
│                                             │
│  [Feature they tried to use]               │
│  [One line explaining the benefit]         │
│                                             │
│  ✓ Unlimited scholarship saves             │
│  ✓ AI SOP Coach for every scholarship      │
│  ✓ Full reality check data                 │
│  ✓ Backwards action plan                   │
│  ✓ Document checklist and uploads          │
│  ✓ Reminders at 30, 14, 7, and 2 days     │
│                                             │
│  [Upgrade to Scholar Pro →] (primary btn)  │
│                                             │
│         Not now (text link)                │
└─────────────────────────────────────────────┘
```

### Post-Payment Success Screen

```
┌─────────────────────────────────────────────┐
│                                             │
│         🎉                                  │
│                                             │
│    Welcome to Scholar Pro, Tolu!           │
│                                             │
│    You now have access to:                 │
│    ✓ Unlimited saves                       │
│    ✓ AI SOP Coach                          │
│    ✓ Full reality check data               │
│    ✓ Document checklist                    │
│    ✓ Advanced deadline reminders           │
│                                             │
│    [Start using Pro →] (primary button)    │
│                                             │
│    Your next billing date: June 27, 2026   │
└─────────────────────────────────────────────┘
```

---

## Revenue Projections

### Conservative Estimate (3% conversion)

| Month | Free Users | Pro Users (3%) | MRR (₦) | MRR (USD) |
|-------|-----------|----------------|---------|----------|
| 1 | 500 | 15 | ₦37,500 | ~$45 |
| 3 | 2,000 | 60 | ₦150,000 | ~$180 |
| 6 | 8,000 | 240 | ₦600,000 | ~$720 |
| 12 | 25,000 | 750 | ₦1,875,000 | ~$2,250 |

### Moderate Estimate (5% conversion)

| Month | Free Users | Pro Users (5%) | MRR (₦) | MRR (USD) |
|-------|-----------|----------------|---------|----------|
| 1 | 500 | 25 | ₦62,500 | ~$75 |
| 3 | 2,000 | 100 | ₦250,000 | ~$300 |
| 6 | 8,000 | 400 | ₦1,000,000 | ~$1,200 |
| 12 | 25,000 | 1,250 | ₦3,125,000 | ~$3,750 |

### With One Institution Client Added

At Month 6 with 1 institution client at ₦50,000:
- Pro subscriptions: ₦1,000,000
- Institution: ₦50,000
- **Total MRR: ₦1,050,000** (~$1,260 USD)

### Annual Revenue Projection (Moderate)

```
Year 1 total: ~₦15,000,000 (~$18,000 USD)
Year 2 total: ~₦60,000,000 (~$72,000 USD) — with 2-3 institution clients
```

---

## Anti-Patterns To Avoid

| Anti-Pattern | Why It Hurts | Better Approach |
|-------------|-------------|----------------|
| Paywall before seeing results | Kills trust and conversion | Show value first, gate on save |
| Hiding Pro features completely | Users do not know what they are paying for | Show and tease every feature |
| Charging for legitimacy scores | Core product differentiator must be free | Always free |
| Annual only pricing | Too big a commitment for students | Monthly first, annual as discount option |
| Aggressive upgrade popups on every screen | Users get annoyed and leave | Only show upgrade prompt at natural gates |
| No free tier | Kills word of mouth | Free tier is your marketing |
| Pricing in USD only | Excludes Nigerian students | Primary price in NGN, USD as secondary |

---

## The One Thing That Drives All Revenue

**Make the free tier genuinely life-changing.**

A student who finds a ₦50 million scholarship through ScholarPath AI for free will tell every single person they know. That word of mouth is the growth engine. The Pro upgrade sells itself when students trust the product completely.

Build the free tier excellently first. Revenue follows trust.

