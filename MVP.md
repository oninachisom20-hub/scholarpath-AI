# 07 — MVP Scope

---

## The MVP Promise

> A student fills in their profile and gets a curated, verified, and actionable list of scholarships they actually qualify for — with enough information and guidance to start applying immediately.

One job. Done completely.

---

## What Is IN The MVP

### Must-Have Features

| Feature | Why It's Critical |
|---------|------------------|
| Profile onboarding (3-step, no signup) | Without a profile, matching is impossible |
| AI scholarship matching feed | The core product — must be excellent |
| Eligibility fit score per scholarship | Differentiates from generic lists |
| Legitimacy score and badge | Builds trust — the #1 barrier to adoption |
| Scholarship detail page | Converts interest into action |
| Plain-language requirements summary | Removes confusion from the evaluation step |
| Application readiness score | Converts browsing into preparation |
| Reality check / success probability | Honest guidance — a key differentiator |
| Deadline tracker with countdown | Solves the #1 failure point |
| Backwards action plan | Turns tracker into a coach |
| Bookmark / save functionality | Enables return visits and tracking |
| Sign up to persist data | Required for email reminders |
| Email deadline reminders (30/14/7/2 days) | Prevents missed deadlines |
| Empty state with adjustment suggestions | Handles zero-result scenarios gracefully |

---

## What Is NOT In The MVP

| Feature | Phase | Reason |
|---------|-------|--------|
| AI SOP / Essay Coach | Phase 2 | High complexity, needs good matching first |
| Community tips feed | Phase 2 | Requires user base before it has value |
| Scholarship comparison (side-by-side) | Phase 2 | Nice to have, not critical for core flow |
| Mobile native app (iOS / Android) | Phase 2 | Web is sufficient for MVP |
| WhatsApp notification integration | Phase 2 | Email reminders cover the need |
| Application document storage | Phase 2 | Out of scope — links to official portals |
| University application guidance | Phase 3 | Separate product area |
| Scholarship interview preparation | Phase 3 | Post-application feature |
| Financial aid calculator | Phase 3 | Different use case |
| Social sharing of scholarship wins | Phase 3 | Growth feature, not core |

---

## MVP User Flow

The critical path every user must complete to experience core value:

```
1. User lands on homepage
        ↓
2. Clicks "Find My Scholarships" — taken to profile form
   (No signup required)
        ↓
3. Completes Step 1: Basic Info
   (Nationality, name, degree level)
        ↓
4. Completes Step 2: Academic Details
   (Field of study, GPA, language scores)
        ↓
5. Completes Step 3: Preferences
   (Destination, financial need, optional uploads)
        ↓
6. Views personalized scholarship feed
   (Ranked by eligibility fit, legitimacy visible)
        ↓
7. Taps a scholarship card to view full details
        ↓
8. Reviews legitimacy score, readiness score, reality check
        ↓
9. Bookmarks scholarship
        ↓
10. Sees deadline tracker with countdown and action plan
        ↓
11. Prompted to sign up to save progress and get reminders
        ↓
12. Signs up and receives confirmation email
```

**Rule:** Sign up comes AFTER the user sees value — never before. Gating the core experience behind a signup wall kills conversion.

---

## MVP Screen List (16 Screens)

| # | Screen | Notes |
|---|--------|-------|
| S-01 | Landing Page | Hero, value prop, how it works, social proof |
| S-02 | Profile Step 1 | Nationality, degree level |
| S-03 | Profile Step 2 | Field of study, GPA, language scores |
| S-04 | Profile Step 3 | Destination, financial need, optional uploads |
| S-05 | Scholarship Match Feed | Ranked results with fit score and legitimacy |
| S-06 | Scholarship Detail | Full info, requirements, links |
| S-07 | Legitimacy Breakdown | Expanded check-by-check verification |
| S-08 | Readiness Score | % ready, itemized checklist, next action |
| S-09 | Reality Check | Success probability vs. typical winner |
| S-10 | Deadline Tracker | Dashboard with countdown and action plan |
| S-11 | Saved Scholarships | Bookmarked list |
| S-12 | Sign Up | Email or Google OAuth |
| S-13 | Log In | Return user authentication |
| S-14 | Profile Settings | Edit profile, preferences |
| S-15 | Notification Settings | Email and browser reminder preferences |
| S-16 | Empty State | No matches — suggestions to adjust |

---

## Definition of Done (MVP)

The MVP is complete when:

- [ ] All 16 screens are designed in high fidelity
- [ ] A clickable prototype covers the full core user flow (S-01 → S-12)
- [ ] The prototype covers the empty state flow (S-04 → S-16 → S-02)
- [ ] A design system document exists with all components
- [ ] 3 usability tests have been conducted with real students
- [ ] All test feedback has been incorporated or documented
- [ ] Designs are responsive (mobile 390px and desktop 1440px)
- [ ] Accessibility review completed (contrast ratios, label coverage)

---

## MVP Success Criteria

| Metric | Target |
|--------|--------|
| Profile completion rate (in usability test) | 70%+ complete all 3 steps |
| Time to first scholarship match | Under 3 minutes |
| Relevance rating of results (usability test feedback) | 4/5 or higher |
| Users who understand the legitimacy score without explanation | 80%+ |
| Users who bookmark at least one scholarship | 60%+ |
| Users who successfully navigate to deadline tracker | 70%+ |
---

## Free vs. Pro — MVP Scope Clarification

The MVP ships with the free tier fully working and the Pro tier partially implemented. Here is exactly what is in scope for each.

### MVP Free Tier — Fully Built

| Feature | Status |
|---------|--------|
| Profile setup (3 steps) | ✓ Full |
| Scholarship matching feed | ✓ Full |
| Legitimacy score | ✓ Full |
| Save up to 3 scholarships | ✓ Full (with upgrade prompt at limit) |
| Basic deadline tracker (countdown) | ✓ Full |
| Reality check label | ✓ Full |
| Sign up / Log in | ✓ Full |
| Email reminders (14d + 2d) | ✓ Full |

### MVP Pro Tier — Build in Phase 1 Post-Launch

| Feature | MVP Status | Phase |
|---------|-----------|-------|
| Unlimited saves | ✓ Gate only (paywall at limit 3) | MVP |
| Paystack payment integration | ✓ Full | MVP |
| AI SOP Coach | Phase 2 | Post-launch |
| Full reality check data | Phase 2 | Post-launch |
| Backwards action plan | Phase 2 | Post-launch |
| Document checklist | Phase 2 | Post-launch |
| Priority reminders (30/14/7/2d) | Phase 2 | Post-launch |
| Comparison tool | Phase 3 | Post-launch |

### Minimum Premium For MVP Launch

The MVP must ship with at least:
1. **The 3-save limit** — the primary conversion trigger
2. **Paystack payment** — so users can actually upgrade
3. **Upgrade prompt UI** — the bottom sheet that converts free to paid
4. **Plan activation** — Pro users get unlimited saves immediately after payment

Everything else (SOP Coach, action plan, document checklist) ships in Phase 2 after validating that users will pay.

