# 09 — UX Principles

---

## Core Design Principles

These six principles govern every design decision in ScholarPath AI. If a design choice conflicts with these principles, the principle wins.

---

### Principle 1 — Advisor, Not a Search Engine

**What it means:**
Every interaction should feel like talking to a knowledgeable friend who understands your specific situation. Not like querying a database.

**In practice:**
- Use first-person, conversational language: "You're a strong match for this scholarship" not "Match score: 87%"
- Explain the *why* behind every recommendation
- Give students a clear next step at every stage — never leave them asking "What do I do now?"
- Surface insights the user didn't know to ask for: "You haven't added a language score — this limits your matches"

**What to avoid:**
- Cold, clinical language ("No results found for your query")
- Unexplained scores without context
- Lists with no prioritization or guidance

---

### Principle 2 — Value Before Friction

**What it means:**
The student must experience real, personalized value before being asked to create an account. Any barrier placed before the core experience kills conversion.

**In practice:**
- Profile form and scholarship results are fully accessible without signup
- Sign up is prompted only after the user has bookmarked a scholarship or spent 5+ minutes in the product
- Sign up is framed as a benefit: "Save your matches and never miss a deadline" — not a gate
- Returning users are recognized and greeted by name after login

**What to avoid:**
- "Sign up to see your results"
- Showing a signup wall before delivering any value
- Requiring email verification before allowing continued browsing

---

### Principle 3 — Radical Clarity

**What it means:**
Scholarship terminology is confusing. Every requirement, score, and term must be explained in plain language, in context, without requiring the user to leave the page.

**In practice:**
- Every requirement has a plain-language summary and a "What this means" tooltip
- Scores (fit, readiness, legitimacy) are always explained with a breakdown
- No abbreviations without expansion (IELTS, SOP, GRE all need tooltips on first appearance)
- Error messages are specific and actionable: "Your GPA (3.4/4.0) is below this scholarship's minimum (3.7/4.0)" not "GPA not met"
- Empty states tell the user what to do, not just what went wrong

**What to avoid:**
- Jargon without explanation
- Scores without breakdowns
- Generic error messages

---

### Principle 4 — Honest and Constructive

**What it means:**
Students deserve accurate information about their chances, even when that information is disappointing. Dishonest optimism wastes months of their time.

**In practice:**
- Show realistic success probability — do not hide low scores
- Every low score must be paired with: a specific reason, a concrete action, and an alternative
- The Reality Check feature is always framed as guidance, not rejection
- "This is a reach scholarship — here are 3 where you're a strong fit" is more valuable than showing only good news

**What to avoid:**
- Hiding or softening unfavorable information
- Showing students scholarships they clearly cannot win
- Framing rejection scores without offering a path forward

---

### Principle 5 — Mobile Responsive First

**What it means:**
Most African students primarily access the internet via smartphone. ScholarPath AI must be fully functional, beautiful, and easy to use on a mid-range Android phone before adapting for desktop.

**In practice:**
- Primary design frame: 390px width
- Touch targets minimum 44x44px
- No hover-only interactions — everything must work with tap
- Font sizes minimum 16px for body text
- Forms designed for mobile keyboard input
- File uploads work on Android camera and file system
- Scholarship cards readable without horizontal scroll

**What to avoid:**
- Desktop-first designs that are "responsive as an afterthought"
- Small touch targets
- Complex interactions that require a mouse
- Heavy images or slow-loading assets

---

### Principle 6 — Speed and Accessibility

**What it means:**
Students on 3G connections in Kano or Enugu must have an equivalent experience to students on fiber in Lagos. No student should be excluded by bandwidth or disability.

**In practice:**
- Core page load under 3 seconds on 3G
- All images in WebP format and lazy-loaded
- Skeleton loading states for any operation over 1 second
- No blocking requests that prevent content from rendering
- WCAG 2.1 AA compliance throughout
- Keyboard navigation fully functional
- Screen reader compatible

**What to avoid:**
- Video backgrounds or large hero images
- Complex animations on initial page load
- Third-party scripts that block rendering
- Color as the only way to communicate meaning

---

## Tone of Voice Guide

### Voice Attributes

| Attribute | Do | Don't |
|-----------|-----|-------|
| Encouraging | "Great news — you match 7 scholarships" | "7 results found" |
| Direct | "Your GPA is below the minimum for this scholarship" | "Your academic profile may not fully align" |
| Honest | "This is a reach — most winners had a 4.0+ GPA" | (hiding this information) |
| Warm | "Here's how you can strengthen your profile" | "Insufficient qualifications" |
| Specific | "Request your recommendation letter today — it takes 2 weeks" | "Prepare your documents" |
| Expert | "Chevening prioritizes leadership experience over GPA" | "Good luck with your application!" |

### Microcopy Examples

| Situation | Correct Copy | Incorrect Copy |
|-----------|-------------|----------------|
| No matches | "No matches yet — try widening your destination preference or adding a language score" | "No results found" |
| Low readiness score | "You're 45% ready. The biggest gap is your recommendation letters — start there." | "Your readiness score is low" |
| Legitimacy warning | "We couldn't verify the official website for this scholarship. Click to see details before applying." | "Legitimacy: Needs Review" |
| Successful bookmark | "Saved! We'll remind you 14 days before the deadline." | "Scholarship saved" |
| Signup prompt | "Save your matches and never miss another deadline. It's free." | "Create an account to continue" |
| Deadline approaching | "12 days left — your SOP should be ready by now. Is it?" | "Deadline: 12 days" |

---

## Key Interaction Patterns

### Profile Form

- One primary question per step (not 10 fields on one screen)
- Progress indicator always visible
- Back button always available
- Auto-save on each step completion
- Smart defaults based on previous answers

### Scholarship Cards

- Tap to expand into detail view (no full page navigation required for quick scan)
- Swipe to bookmark (mobile gesture — optional, not primary)
- Legitimacy badge always visible without tapping
- Deadline urgency communicated by color change automatically

### Score Displays

- Animated ring draws on screen entry
- Breakdown expandable below ring
- Most important action highlighted after breakdown
- Color changes from red to amber to green as score improves

### Empty States

- Always illustrated (not just text)
- Always explain WHY there are no results
- Always offer 1-2 specific actions to get results
- Never just "No results found" alone

### Loading States

- Skeleton screens (not spinners) for card grids
- Spinner acceptable for single-action loading (e.g., verifying GPA)
- Progress indicator for multi-step processes (profile form)
- Estimated time for AI operations over 3 seconds: "Matching your profile — usually takes 3-5 seconds"

### Error States

- Specific about what went wrong
- Specific about what to do to fix it
- Never blame the user
- Always offer an alternative path

### Success States

- Celebrate meaningful moments: first match, first bookmark, profile complete, application submitted
- Micro-animations on key completions
- Always include a clear next action after celebration

### Notifications

- Permission requested only after user has received value (not on first page load)
- Clear description of what notifications will be sent before asking permission
- Easy to manage in settings
- Email reminders sent at 30, 14, 7, and 2 days before deadline

---

## Design Anti-Patterns to Avoid

| Anti-Pattern | Why It's Harmful |
|-------------|-----------------|
| Signup gate before value | Kills conversion — students leave without seeing results |
| Generic error messages | Frustrates users and provides no path forward |
| Overwhelming options | Decision paralysis — students stop engaging |
| Showing irrelevant scholarships | Destroys trust in the matching engine |
| Hiding negative information | Students waste months on impossible applications |
| Desktop-only design | Excludes the majority of target users |
| Over-celebrating minor actions | Cheapens genuine achievements |
| Vague CTAs ("Click here", "Learn more") | Reduces clarity and conversion |
| Autoplay reminders | Intrusive, creates negative associations |
| Dark patterns (e.g., hard-to-find unsubscribe) | Destroys trust and violates WCAG 