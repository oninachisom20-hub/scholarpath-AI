# 18 — User Flows

> Detailed flow diagrams for every user path including edge cases and error states. Use these as the reference for prototype linking in Figma.

---

## Flow 1 — Core MVP Flow (First-Time User)

The most important flow in the product. Every design decision should protect this path.

```
START: User lands on homepage (S-01)
    │
    ▼
User reads hero section
    │
    ├─ Exits (bounces) ──────────────────────────── END (lost user)
    │
    ▼
User clicks "Find My Scholarships"
    │
    ▼
S-02: Profile Step 1 — Basic Info
    │
    ├─ Selects nationality + degree level
    │       │
    │       ▼
    │   Clicks Continue
    │       │
    │       ▼
    │   S-03: Profile Step 2 — Academic Details
    │       │
    │       ├─ Fills field of study + GPA (+ optional language scores)
    │       │       │
    │       │       ▼
    │       │   Clicks Continue
    │       │       │
    │       │       ▼
    │       │   S-04: Profile Step 3 — Preferences
    │       │       │
    │       │       ├─ Selects destination + financial need
    │       │       │       │
    │       │       │       ├─ Optionally uploads CV/Transcript
    │       │       │       │
    │       │       │       ▼
    │       │       │   Clicks "Find My Scholarships"
    │       │       │       │
    │       │       │       ▼
    │       │       │   Loading state: "Analyzing your profile..."
    │       │       │       │
    │       │       │       ├─ 0 results found ──► S-16 Empty State
    │       │       │       │
    │       │       │       ▼
    │       │       │   S-05: Scholarship Match Feed
    │       │       │       │
    │       │       │       ├─ Browses cards
    │       │       │       │
    │       │       │       ▼
    │       │       │   Taps scholarship card
    │       │       │       │
    │       │       │       ▼
    │       │       │   S-06: Scholarship Detail
    │       │       │       │
    │       │       │       ├─ Taps legitimacy badge ──► S-07 Legitimacy Breakdown
    │       │       │       │                                   │
    │       │       │       │                                   └──► Back to S-06
    │       │       │       │
    │       │       │       ├─ Taps readiness "View breakdown" ──► S-08 Readiness Score
    │       │       │       │                                              │
    │       │       │       │                                              └──► Back to S-06
    │       │       │       │
    │       │       │       ├─ Taps "See details" (Reality Check) ──► S-09 Reality Check
    │       │       │       │                                                 │
    │       │       │       │                                                 └──► Back to S-06
    │       │       │       │
    │       │       │       ▼
    │       │       │   Taps Bookmark button
    │       │       │       │
    │       │       │       ├─ Not logged in ──► Toast + "Sign up to save" prompt
    │       │       │       │                           │
    │       │       │       │                           ├─ Signs up ──► S-12 → S-10 Dashboard
    │       │       │       │                           │
    │       │       │       │                           └─ Dismisses ──► Returns to S-06
    │       │       │       │
    │       │       │       ├─ Logged in ──► Bookmark saved → Toast "Saved!"
    │       │       │       │
    │       │       │       ▼
    │       │       │   "View Tracker" prompt appears
    │       │       │       │
    │       │       │       ▼
    │       │       │   S-10: Deadline Tracker Dashboard
    │       │       │       │
    │       │       │       ▼
    │       │       │   User sees scholarship with countdown + action plan
    │       │       │       │
    │       │       │       ▼
    │       │       │  END: Core value delivered ✓
```

---

## Flow 2 — Return User (Logged In)

```
START: User opens app (direct URL or bookmark)
    │
    ▼
System detects active session
    │
    ├─ Session valid ──► S-10: Deadline Tracker Dashboard
    │
    └─ Session expired ──► S-01 Landing (with "Welcome back" CTA)
                                  │
                                  ▼
                              S-13: Log In
                                  │
                                  ▼
                              S-10: Dashboard
```

---

## Flow 3 — Empty State Recovery

```
S-04: User submits profile
    │
    ▼
AI matching runs
    │
    ▼
0 results found
    │
    ▼
S-16: Empty State
    │
    ├─ "Adjust your profile" CTA ──► S-02 Profile Step 1 (pre-filled)
    │       │
    │       ▼
    │   User changes destination from "Germany" to "Open to any"
    │       │
    │       ▼
    │   S-03 (pre-filled, user continues)
    │       │
    │       ▼
    │   S-04 (pre-filled, user resubmits)
    │       │
    │       ▼
    │   Results found ──► S-05 Match Feed
    │
    └─ "Browse all scholarships" ──► S-05 with no filters applied
```

---

## Flow 4 — Bookmark Without Account

```
S-06: User taps Bookmark (not logged in)
    │
    ▼
Scholarship is temporarily saved in session
    │
    ▼
Toast appears: "Saved! Create a free account to keep it permanently."
    │
    ├─ User taps "Create Account" ──► S-12 Sign Up
    │       │
    │       ▼
    │   User completes sign up
    │       │
    │       ▼
    │   Session scholarship transferred to account
    │       │
    │       ▼
    │   S-10 Dashboard — scholarship already visible ✓
    │
    └─ User dismisses ──► Returns to S-06 (scholarship still shown as saved in session)
                              │
                              └─ If user closes browser: session saved scholarship is lost
                                        (acceptable — prompt appears again next visit)
```

---

## Flow 5 — Legitimacy Drill-Down

```
S-05: User sees scholarship card with "Needs Review" badge
    │
    ▼
User is suspicious — wants to know more
    │
    ▼
Taps scholarship card ──► S-06 Detail
    │
    ▼
"Needs Review" badge is prominent at top of page
    │
    ▼
User taps badge ──► S-07 Legitimacy Breakdown
    │
    ├─ Sees: 6 checks passed, 2 checks failed
    │
    ├─ Failed check 1: "Contact information not verifiable"
    │
    ├─ Failed check 2: "Domain registered less than 6 months ago"
    │
    ▼
User reads: "We recommend researching this scholarship independently before applying."
    │
    ├─ User taps "Official website" ──► Opens official URL in new tab to verify
    │
    └─ User taps "Report an issue" ──► Form to flag the scholarship to ScholarPath team
```

---

## Flow 6 — Readiness Improvement Loop

```
S-08: User sees Readiness Score of 45%
    │
    ▼
User reads checklist:
    ├─ ✓ GPA meets minimum
    ├─ ✓ Nationality accepted
    ├─ ✗ Language test score missing
    ├─ ✗ Transcript not uploaded
    └─ ✗ Recommendation letters not confirmed
    │
    ▼
"What to do next" highlighted: "Add your IELTS score in your profile — takes 1 minute"
    │
    ▼
User taps ──► S-14 Profile Settings (scrolled to language scores section)
    │
    ▼
User adds IELTS score: 7.0
    │
    ▼
User saves changes
    │
    ▼
System re-calculates readiness
    │
    ▼
Toast: "Profile updated — readiness improved!"
    │
    ▼
User returns to S-08 ──► Readiness now shows 62% (+17 points)
```

---

## Flow 7 — Reality Check → Pivot

```
S-09: User sees Reality Check for Chevening Scholarship
    │
    ▼
Label: "Reach" (amber)
    │
    ▼
Comparison table:
    ├─ User GPA: 3.4/5.0 vs. Typical: 4.2/5.0
    └─ Acceptance rate: 0.8%
    │
    ▼
Assessment: "Chevening is highly competitive. Your GPA is below the average recipient.
             Students with strong leadership experience still win — but it's a long shot."
    │
    ▼
"Better fits for you:" section shows 3 alternatives:
    ├─ DAAD Scholarship (Germany) — 81% fit — Strong Fit
    ├─ Commonwealth Scholarship (UK) — 76% fit — Moderate Fit
    └─ MasterCard Foundation Scholars (various) — 73% fit — Moderate Fit
    │
    ├─ User taps DAAD card ──► S-06 DAAD Detail
    │
    └─ User keeps Chevening bookmarked anyway ("Ambitious but possible")
```

---

## Flow 8 — Deadline Tracker Management

```
S-10: User views dashboard
    │
    ├─ Sees 3 saved scholarships:
    │       ├─ Chevening: 47 days (Green)
    │       ├─ DAAD: 18 days (Amber)
    │       └─ Commonwealth: 8 days (Red)
    │
    ├─ Taps Commonwealth row (most urgent)
    │       │
    │       ▼
    │   Expanded row shows:
    │       ├─ Backwards action plan: "Deadline in 8 days — submit NOW"
    │       ├─ Status: "In Progress"
    │       └─ Next action: "Final review and proofreading"
    │
    ├─ User updates status: "In Progress" → "Documents Ready"
    │       │
    │       ▼
    │   Row updates visually
    │
    └─ User taps "Find more scholarships" ──► S-05 Match Feed
```

---

## Flow 9 — Sign Up Flow

```
S-12: User reaches Sign Up page
    │
    ├─ Option A: Google OAuth
    │       │
    │       ▼
    │   Google account picker opens
    │       │
    │       ├─ User selects account ──► Account created ──► S-10 Dashboard
    │       │
    │       └─ User cancels ──► Returns to S-12
    │
    └─ Option B: Email + Password
            │
            ▼
        User enters email + password
            │
            ├─ Email already exists ──► Inline error: "Already registered. Log in instead?"
            │
            ├─ Password too weak ──► Inline error: "Password must be at least 8 characters"
            │
            ├─ Checks terms checkbox
            │
            ▼
        Clicks "Create Account"
            │
            ▼
        Loading state
            │
            ▼
        Account created
            │
            ▼
        S-10 Dashboard
            │
            ├─ Toast: "Welcome to ScholarPath, Tolu! 🎉"
            └─ Email verification sent (non-blocking — user can continue)
```

---

## Flow 10 — Notification Permission Request

```
S-10: User views dashboard for the first time after signup
    │
    ▼
After 30 seconds of engagement OR first bookmark saved
    │
    ▼
Browser notification permission modal appears:
    "Never miss a deadline — allow ScholarPath to send you reminders"
    [Allow] [Not Now]
    │
    ├─ Allow ──► Browser permission granted
    │       │
    │       └──► Toast: "You'll be notified 30, 14, 7, and 2 days before each deadline"
    │
    └─ Not Now ──► Dismissed (no repeat for 7 days)
                        │
                        └──► "Manage in Settings" link visible in footer
```

---

## Edge Case Flows

### EC-01 — Expired Scholarship Accessed Directly

```
User visits S-06 for a scholarship that expired yesterday
    │
    ▼
Large amber banner at top: "This scholarship's current cycle is closed.
Applications are no longer being accepted."
    │
    ▼
Detail page still visible (for reference)
    │
    ▼
"Set a reminder for next cycle" CTA:
    → User can bookmark and add note "Check September 2027 for next cycle"
```

### EC-02 — Likely Scam Scholarship

```
User lands on S-06 for a "Likely Scam" scholarship
    │
    ▼
Full-page red warning banner:
    "⚠️ This scholarship has failed our scam detection checks.
     Do NOT pay any fees. Do NOT share personal financial details."
    │
    ├─ "See why" ──► S-07 Legitimacy Breakdown
    │
    └─ Bookmark button is disabled (with tooltip: "We've disabled saving for flagged scholarships")
```

### EC-03 — Internet Connection Lost

```
User is on S-10 Dashboard
    │
    ▼
Internet connection drops
    │
    ▼
Top banner appears: "You're offline — showing your last saved data"
    │
    ▼
Cached scholarship data still visible
    │
    ▼
Interactive actions (status update, new bookmark) show:
    "This will be saved when you reconnect"
    │
    ▼
Connection restored ──► Banner disappears ──► Actions sync automatically
```

### EC-04 — Session Timeout

```
User has been inactive for 30 days
    │
    ▼
User returns to dashboard URL
    │
    ▼
Session expired — redirected to S-01 Landing
    │
    ▼
Banner: "Welcome back! Log in to see your saved scholarships."
    │
    ▼
S-13 Log In ──► Session restored ──► S-10 Dashboard
    │
    └─ All saved scholarships and profile intact