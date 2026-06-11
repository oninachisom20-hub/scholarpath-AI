# 05 — Information Architecture

---

## Site Map

```
ScholarPath AI
│
├── PUBLIC (No login required)
│   ├── S-01  Landing Page / Homepage
│   ├── S-02  Profile Setup — Step 1: Basic Info
│   ├── S-03  Profile Setup — Step 2: Academic Details
│   ├── S-04  Profile Setup — Step 3: Preferences
│   ├── S-05  Scholarship Match Results Feed
│   ├── S-06  Scholarship Detail Page
│   ├── S-07  Legitimacy Score Breakdown
│   ├── S-12  Sign Up Page
│   ├── S-13  Log In Page
│   └── S-16  Empty State — No Matches Found
│
├── REGISTERED (Login required)
│   ├── S-08  Application Readiness Score Breakdown
│   ├── S-09  Reality Check Panel
│   ├── S-10  Deadline Tracker Dashboard
│   ├── S-11  Saved Scholarships
│   ├── S-14  User Profile Settings
│   └── S-15  Notification Preferences
│
└── PHASE 2 (Post-launch)
    ├── S-17  SOP / Essay Coach
    ├── S-18  Application Progress Tracker
    ├── S-19  Community Tips Feed
    └── S-20  Scholarship Comparison Tool
```

---

## Complete Screen Inventory

| Screen # | Screen Name | Access | Priority | Description |
|----------|-------------|--------|----------|-------------|
| S-01 | Landing Page | Public | MVP — Critical | Hero, value prop, how it works, social proof, CTA |
| S-02 | Profile Setup Step 1 | Public | MVP — Critical | Nationality, name, degree level |
| S-03 | Profile Setup Step 2 | Public | MVP — Critical | Field of study, GPA, language scores |
| S-04 | Profile Setup Step 3 | Public | MVP — Critical | Destination preference, financial need, optional uploads |
| S-05 | Scholarship Match Feed | Public | MVP — Critical | Ranked list of matched scholarships |
| S-06 | Scholarship Detail | Public | MVP — Critical | Full scholarship info, requirements, links |
| S-07 | Legitimacy Breakdown | Public | MVP — Critical | Detailed legitimacy check results |
| S-08 | Readiness Score | Registered | MVP — Critical | % ready, missing items, action list |
| S-09 | Reality Check | Registered | MVP — Important | Success probability vs. typical winner |
| S-10 | Deadline Tracker | Registered | MVP — Critical | All saved scholarships with countdowns |
| S-11 | Saved Scholarships | Registered | MVP — Important | Bookmarked scholarship list |
| S-12 | Sign Up | Public | MVP — Critical | Email + password, Google OAuth |
| S-13 | Log In | Public | MVP — Critical | Return user authentication |
| S-14 | Profile Settings | Registered | MVP — Important | Edit academic profile, notification preferences |
| S-15 | Notifications | Registered | MVP — Important | Email and browser reminder settings |
| S-16 | Empty State | Public | MVP — Critical | No matches found — suggestions to adjust profile |
| S-17 | SOP Coach | Registered | Phase 2 | AI essay guidance and feedback |
| S-18 | Application Tracker | Registered | Phase 2 | Document checklist per scholarship |
| S-19 | Community Tips | Registered | Phase 2 | Peer scholarship experience sharing |
| S-20 | Comparison Tool | Registered | Phase 2 | Side-by-side scholarship comparison |

---

## Navigation Structure

### Primary Navigation (Logged Out)
- Logo → S-01 Landing
- How it Works → S-01 #how-it-works section
- Find Scholarships → S-02 Profile Setup
- Log In → S-13
- Get Started (CTA) → S-02

### Primary Navigation (Logged In)
- Logo → S-10 Dashboard
- Find Scholarships → S-05 Feed
- My Scholarships → S-11 Saved
- Tracker → S-10 Deadline Tracker
- Profile → S-14 Settings
- Notifications → S-15

### Bottom Navigation (Mobile — Logged In)
- Home / Dashboard
- Search / Find
- Saved
- Profile

---

## Content Hierarchy Per Screen

### S-01 — Landing Page
1. Navigation bar (logo, login, CTA)
2. Hero section (headline, subheadline, CTA, hero illustration)
3. Social proof (number of matches made, student testimonials)
4. How it works (3-step visual)
5. Feature highlights (legitimacy, readiness, reality check)
6. Nigeria-specific call out (top scholarships for Nigerian students)
7. FAQ section
8. Final CTA section
9. Footer

### S-05 — Scholarship Match Feed
1. Profile summary bar (editable)
2. Results count + sort options
3. Filter panel (collapsible on mobile)
4. Scholarship cards (ranked by fit score)
5. Pagination / load more
6. "Adjust profile" prompt if results are limited

### S-06 — Scholarship Detail
1. Back navigation
2. Scholarship header (name, institution, country)
3. Legitimacy badge (prominent)
4. Quick stats (deadline, coverage, fit score)
5. Plain-language requirements
6. Readiness score module
7. Reality check module
8. Action buttons (Bookmark, Visit Official Site)
9. Related scholarships

### S-10 — Deadline Tracker
1. Welcome header
2. Summary stats (total saved, due soon, submitted)
3. Scholarship list sorted by urgency
4. Per-scholarship: name, deadline countdown, status, next action
5. Overdue / expired section (collapsed)

---

## URL Structure

```
/                           → Landing page
/find                       → Profile setup (Step 1)
/find/academic              → Profile setup (Step 2)
/find/preferences           → Profile setup (Step 3)
/results                    → Scholarship match feed
/scholarship/:id            → Scholarship detail page
/scholarship/:id/legitimacy → Legitimacy breakdown
/scholarship/:id/readiness  → Readiness score
/scholarship/:id/reality    → Reality check
/dashboard                  → Deadline tracker (requires login)
/saved                      → Saved scholarships (requires login)
/profile                    → User profile settings (requires login)
/signup                     → Sign up
/login                      → Log in
/404                        → Not found
```

---

## Key User Flows

### Flow 1: First-Time User (Core MVP Flow)
```
S-01 → S-02 → S-03 → S-04 → S-05 → S-06 → S-08 → S-10 → S-12
(Land)  (P1)   (P2)   (P3)  (Feed) (Detail) (Ready) (Track) (Signup)
```

### Flow 2: Return User (Logged In)
```
S-13 → S-10 → S-05 → S-06 → S-11
(Login) (Dashboard) (Browse) (Detail) (Saved)
```

### Flow 3: No Results
```
S-04 → S-16 → S-02
(Profile) (Empty) (Edit Profile)
```

### Flow 4: Bookmark Journey
```
S-06 → [Bookmark tap] → S-10 → S-12
(Detail)                (Tracker) (Signup prompt)