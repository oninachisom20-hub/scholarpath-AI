# 17 — Screen Specifications

> Detailed specifications for all 16 MVP screens. Each spec covers: purpose, layout, components, content, interactions, and edge cases.

---

## How to Read This Document

Each screen spec follows this structure:
- **Purpose** — what this screen must achieve
- **Entry points** — how users arrive at this screen
- **Layout** — structural description of the screen
- **Components** — UI elements present and their states
- **Interactions** — what happens when users interact
- **Edge cases** — non-standard states to design
- **Success condition** — what "done" looks like for this screen

---

## S-01 — Landing Page

**Purpose:** Convert a skeptical first-time visitor into someone who starts the profile form. Build enough trust in 5 seconds that the user stays.

**Entry points:** Direct URL, WhatsApp shared link, social media, search engine

**Layout (top to bottom):**
1. Navigation bar
2. Hero section
3. Social proof bar
4. How it works (3 steps)
5. Feature highlights (3 cards)
6. Nigeria callout section
7. FAQ accordion
8. Final CTA section
9. Footer

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Nav bar | Sticky on scroll | Logo left, Log In right, Get Started CTA button |
| Hero headline | Static | Must mention students and scholarships specifically |
| Hero CTA button | Default / Hover / Active | "Find My Scholarships — Free" — links to S-02 |
| Social proof numbers | Animated count-up on scroll into view | Scholarships verified, students matched |
| How it works | 3-step visual with icons | Step 1: Profile, Step 2: Match, Step 3: Apply |
| Feature cards | 3 cards — Legitimacy, Readiness, Reality Check | Each with icon, title, 2-line description |
| Nigeria callout | Static section with flag | "Built for Nigerian students" messaging |
| FAQ accordion | Collapsed by default | 5-7 common questions, expands on click |
| Final CTA | Full-width section | Repeat of primary CTA button |
| Footer | Static | Links: About, Privacy, Terms, Contact |

**Interactions:**
- Sticky nav appears on scroll past hero section
- FAQ items expand/collapse on click — only one open at a time
- CTA buttons scroll-animate into view (fade up)
- Social proof numbers count up when scrolled into view

**Edge cases:**
- Returning logged-in user: nav shows "Dashboard" instead of "Log In"
- Slow connection: hero image replaced with solid color gradient while loading

**Success condition:** User clicks CTA and reaches S-02 within 60 seconds of landing.

---

## S-02 — Profile Setup Step 1 (Basic Info)

**Purpose:** Capture nationality and degree level — the two hardest filters. Make the form feel fast and purposeful.

**Entry points:** S-01 CTA button, direct URL `/find`

**Layout:**
1. Progress indicator (Step 1 of 3)
2. Step heading and subheading
3. Nationality field (searchable dropdown)
4. Degree level field (single select — visual option cards)
5. Continue button
6. "Already have an account? Log in" link

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Progress bar | 33% filled | 3 dots: filled, empty, empty |
| Step label | Static | "Step 1 of 3 · About 1 minute" |
| Nationality dropdown | Default / Open / Selected / Error | Searchable, countries sorted by relevance (Nigeria first) |
| Degree level cards | Default / Selected / Hover | 4 options: Undergraduate, Masters, PhD, Other — visual cards not a dropdown |
| Continue button | Disabled (until fields complete) / Active | Enabled only when both fields are filled |

**Interactions:**
- Nationality: Typing filters options in real-time
- Degree level: Tap card to select — selected card gets blue border and fill
- Continue button: Disabled state until both fields selected
- Back button: Not shown on Step 1 (it's the start)

**Validation:**
- Nationality: Required — cannot continue without selecting
- Degree level: Required — cannot continue without selecting

**Edge cases:**
- User returns to this step via Back from Step 2: Previous selections pre-filled
- Country not found in dropdown: Show "Other" option at bottom of list
- Slow connection when loading country list: Show skeleton dropdown

**Success condition:** User selects nationality and degree level and taps Continue within 90 seconds.

---

## S-03 — Profile Setup Step 2 (Academic Details)

**Purpose:** Capture field of study, GPA, and optional language scores — the core academic matching data.

**Entry points:** S-02 Continue button

**Layout:**
1. Progress indicator (Step 2 of 3)
2. Step heading
3. Field of study (searchable dropdown)
4. GPA input (numeric with scale selector)
5. Language scores section (optional — collapsible)
6. Continue button
7. Back button

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Progress bar | 66% filled | 3 dots: filled, filled, empty |
| Field of study | Default / Open / Selected / Error | Searchable, 50+ categories with aliases |
| GPA input | Default / Focused / Filled / Error | Numeric input — auto-detects scale |
| GPA scale selector | 4.0 / 5.0 / 7.0 / % | Dropdown adjacent to GPA input |
| Language section toggle | Collapsed / Expanded | "Add language test scores (optional)" |
| IELTS input | Hidden until expanded / Default / Filled | Numeric, 0.0–9.0 range |
| TOEFL input | Hidden until expanded / Default / Filled | Numeric, 0–120 range |
| Continue button | Disabled / Active | Active when field of study and GPA are filled |
| Back button | Always active | Returns to S-02 with fields preserved |

**Interactions:**
- Field of study: Typing shows matching options. If nothing matches, show "Try a broader term"
- GPA: User enters number, selects scale from dropdown. System validates range
- Language toggle: Tap to expand — smooth accordion animation
- Continue: Validates GPA is within selected scale range before proceeding

**Validation:**
- Field of study: Required
- GPA: Required, must be within valid range for selected scale (e.g., 0.0–5.0 for 5.0 scale)
- IELTS: Optional, 0.0–9.0
- TOEFL: Optional, 0–120

**Edge cases:**
- User enters GPA out of range: Inline error "Please enter a GPA between 0 and 5.0"
- User cannot find field of study: Show "Other" option and free text input
- User has no language scores: Language section stays collapsed — that is fine

**Success condition:** User fills field of study and GPA and taps Continue.

---

## S-04 — Profile Setup Step 3 (Preferences)

**Purpose:** Capture destination preference and financial need. Offer optional document upload. Deliver results immediately after.

**Entry points:** S-03 Continue button

**Layout:**
1. Progress indicator (Step 3 of 3)
2. Step heading
3. Destination preference (multi-select dropdown)
4. Financial need (3 option cards)
5. Optional uploads section
6. "Find My Scholarships" button (final CTA)
7. Back button

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Progress bar | 100% filled | 3 dots: filled, filled, filled |
| Destination multi-select | Default / Open / Selected | Can select multiple countries OR "Open to any" |
| Financial need cards | Default / Selected | 3 options: Yes / No / Prefer not to say |
| Optional upload area | Collapsed / Expanded | "Upload CV or Transcript (optional — improves matches)" |
| CV upload | Hidden / Ready / Uploading / Complete / Error | PDF, max 5MB |
| Transcript upload | Hidden / Ready / Uploading / Complete / Error | PDF, max 5MB |
| Find My Scholarships button | Active always | Green primary button — most important button in the app |
| Back button | Active | Returns to S-03 |

**Interactions:**
- "Open to any" in destination: Deselects all other countries and disables multi-select
- Selecting specific countries: Deselects "Open to any"
- Financial need: Single select — selecting one deselects the others
- Upload: File picker opens on tap. Shows progress bar during upload. Shows filename + remove option on success.
- Find My Scholarships: Shows loading state immediately ("Analyzing your profile...") then navigates to S-05

**Validation:**
- Destination: Required — must select at least one country or "Open to any"
- Financial need: Required — must select one option
- File uploads: Optional, PDF only, max 5MB each

**Edge cases:**
- File too large: "This file is too large. Maximum size is 5MB."
- Non-PDF file: "Please upload a PDF file."
- Upload fails: "Upload failed. You can skip this and add it later in settings."
- No matches found after submission: Redirect to S-16 empty state

**Success condition:** User completes all required fields and taps "Find My Scholarships."

---

## S-05 — Scholarship Match Feed

**Purpose:** Show the student a curated, ranked list of scholarships they actually qualify for. Deliver the core value promise.

**Entry points:** S-04 Find My Scholarships button, return visit after login

**Layout:**
1. Results header (count + sort)
2. Profile summary bar (editable)
3. Filter chips (horizontal scroll)
4. Scholarship cards list (vertical scroll)
5. Load more button or infinite scroll
6. Footer

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Results header | Static | "7 scholarships match your profile" |
| Sort dropdown | Default (Fit Score) / Open | Options: Fit Score, Deadline, Coverage Type |
| Profile summary bar | Static with edit icon | Shows: Country · Degree · Field · GPA |
| Filter chips | Default / Active | Country, Coverage, Deadline, Legitimacy |
| Scholarship card | Default / Hover / Bookmarked / Loading | See card spec below |
| Skeleton cards | Shown during load | 3 skeleton cards while AI processes |
| Load more button | Default / Loading | Shows after 15 results |
| No more results text | Shows when all results loaded | "Showing all X matches" |

**Scholarship Card Sub-Components:**
- Institution name (Caption, Slate 500)
- Scholarship name (Heading 3, Slate 900, bold)
- Country + flag emoji
- Eligibility fit badge (colored, percentage)
- Legitimacy badge (icon + label)
- Coverage type label
- Deadline countdown (color-coded)
- Bookmark icon button (right-aligned)

**Interactions:**
- Tap card body: Navigate to S-06 Scholarship Detail
- Tap bookmark icon: Save scholarship — animate icon, show toast "Saved!"
- Tap filter chip: Apply filter — results re-sort/filter
- Tap "Edit profile" in summary bar: Navigate to S-14 Profile Settings
- Pull to refresh (mobile): Re-fetch results

**Edge cases:**
- 0 results: Redirect to S-16 empty state
- 1-3 results only: Show message "Widening your search may reveal more — try 'Open to any' destination"
- All results bookmarked: All bookmark icons show filled state
- Filter reduces results to 0: Show inline "No results with this filter — clear filter to see all matches"

**Success condition:** User sees personalized results and taps at least one scholarship card.

---

## S-06 — Scholarship Detail Page

**Purpose:** Give the student everything they need to decide whether to apply — requirements, legitimacy, readiness, reality check, and the official link.

**Entry points:** S-05 card tap

**Layout:**
1. Back navigation + share button
2. Scholarship header (name, institution, country)
3. Quick stats bar (deadline, coverage, fit score)
4. Legitimacy badge (prominent)
5. Plain-language requirements
6. Readiness score module
7. Reality check module
8. Action buttons (Bookmark + Visit Official Site)
9. Related scholarships

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Back button | Always visible | Returns to S-05 with scroll position preserved |
| Share button | Default / Active | Shares scholarship link via native share sheet |
| Legitimacy badge | Verified / Needs Review / Likely Scam / Expired | Tappable — links to S-07 Legitimacy Breakdown |
| Quick stats bar | Static | Shows: Deadline countdown · Coverage type · Fit score |
| Requirements section | Expandable items | Each requirement: plain-language summary + "Do you meet this?" checkmark |
| Readiness ring | Animated on entry | Score ring with percentage + "View breakdown" link to S-08 |
| Reality check label | Strong Fit / Moderate / Reach / Not Realistic | With 1-line explanation + "See details" link to S-09 |
| Bookmark button | Saved / Unsaved | Primary action — large button |
| Official site button | Default / Loading | Opens official URL in new tab |
| Related scholarships | 3 cards | Other strong-fit scholarships from the same country or field |

**Interactions:**
- Legitimacy badge tap: Navigate to S-07
- Readiness "View breakdown": Navigate to S-08
- Reality check "See details": Navigate to S-09
- Bookmark: Toggle save state — if not logged in, prompt signup (S-12)
- Official site: Opens in new browser tab
- Share: Native OS share sheet (mobile) or copy-link button (desktop)

**Edge cases:**
- Official link is broken: Show "The official website may be temporarily unavailable. Try again later." with a Google search fallback link
- Scholarship is expired: Show large "This scholarship cycle is currently closed" banner at top. Still show details for reference.
- User is not logged in: Bookmark button works but shows "Sign up to save permanently" tooltip

**Success condition:** User understands the scholarship's requirements and takes an action (bookmark or visit site).

---

## S-07 — Legitimacy Score Breakdown

**Purpose:** Show the student exactly how the legitimacy score was calculated, building trust through radical transparency.

**Entry points:** S-06 legitimacy badge tap

**Layout:**
1. Back navigation
2. Overall legitimacy badge (large)
3. Check-by-check breakdown table
4. Last verified date
5. Official source link
6. "Report an issue" link
7. Back to scholarship button

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Overall badge | Verified / Needs Review / Likely Scam / Expired | Large version with icon and label |
| Check table | Pass / Fail / Warning per check | 8 checks, each with icon + label + 1-line explanation |
| Last verified | Static | "Last verified: May 15, 2026" |
| Official source | Clickable link | Opens in new tab |
| Report link | Default | "Something looks wrong? Report it" |

**Checks shown:**
1. Official source ✓/✗ — "Links to a verified university or government website"
2. Active status ✓/✗ — "Currently accepting applications"
3. Deadline validity ✓/✗ — "Deadline is in the future and consistent across sources"
4. Organization credibility ✓/✗ — "Awarding body is a known, verifiable institution"
5. No payment required ✓/✗ — "Application requires no fees of any kind"
6. Contact information ✓/✗ — "Verifiable contact details available"
7. Domain age ✓/✗ — "Website has been established for more than 6 months"
8. Consistent information ✓/✗ — "Details match across multiple sources"

**Edge cases:**
- All checks pass: Show celebratory green header "This scholarship passed all verification checks"
- Payment required (automatic scam): Show prominent red warning "This scholarship requires a payment to apply — this is a strong indicator of fraud. We recommend you do not apply."

**Success condition:** User understands why the legitimacy score is what it is.

---

## S-08 — Application Readiness Score

**Purpose:** Tell the student exactly how prepared they are to apply and what to do to become fully ready.

**Entry points:** S-06 "View breakdown" link, S-10 Deadline Tracker per-scholarship detail

**Layout:**
1. Back navigation
2. Scholarship reference (name, deadline)
3. Readiness ring (large, animated)
4. Score label and summary sentence
5. Itemized checklist
6. "What to do next" highlighted action
7. Estimated time to full readiness

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Readiness ring | 0–100%, color-coded | Red 0-40%, Amber 41-70%, Green 71-100% |
| Checklist items | Complete ✓ / Missing ✗ / Optional ○ | Color-coded, specific to this scholarship |
| Next action highlight | Yellow callout box | Single most impactful action |
| Time estimate | Static | "Estimated time to full readiness: ~2 weeks" |

**Checklist items (example for a specific scholarship):**
- ✓ GPA meets minimum (3.8 ≥ 3.5 required)
- ✓ Nationality accepted (Nigeria is eligible)
- ✓ Degree level matches (Masters)
- ✓ Field of study matches (Computer Science)
- ✗ Language test score missing (IELTS 6.5 required — add your score in profile)
- ✗ Transcript not uploaded (add in profile settings)
- ✗ Recommendation letters not confirmed (request them from your supervisor)
- ✗ SOP not started (begin drafting your Statement of Purpose)
- ○ CV not uploaded (optional but recommended)

**Edge cases:**
- 100% ready: "You're fully ready to apply. Go for it!" with green celebration state
- 0% ready: "You have a way to go, but it's doable. Start with the first item below." — never show 0% as hopeless

**Success condition:** User knows exactly what to do next and feels motivated to do it.

---

## S-09 — Reality Check Panel

**Purpose:** Give an honest, data-driven assessment of the student's success probability with constructive framing.

**Entry points:** S-06 "See details" link

**Layout:**
1. Back navigation
2. Success probability label (large, colored)
3. Comparison data table (user vs. typical recipient)
4. Honest assessment paragraph
5. Constructive path forward
6. Alternative scholarships (3 cards with better fit)

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Probability label | Strong Fit / Moderate Fit / Reach / Not Realistic | Large, color-coded badge |
| Comparison table | 2 columns: You vs. Typical Recipient | GPA, nationality, field, experience |
| Assessment text | Dynamic | Written in warm, honest, supportive tone |
| Alternatives section | 3 scholarship cards | Same field, better fit score |

**Example comparison table:**

| Attribute | You | Typical Recipient |
|-----------|-----|------------------|
| GPA | 3.8/5.0 | 4.2/5.0 |
| Nationality | Nigeria | 60% sub-Saharan Africa |
| Field | Computer Science | STEM (strong match) |
| Annual applicants | — | ~65,000 |
| Acceptance rate | — | 0.8% |

**Edge cases:**
- No historical data available: "We don't have enough data on past recipients for this scholarship. We recommend applying if your readiness score is above 70%."
- "Not Realistic" label: Must always be followed by 3 alternatives. Never show without alternatives.

**Success condition:** User understands their position honestly and either feels confident to apply or pivots to a better-fit scholarship.

---

## S-10 — Deadline Tracker Dashboard

**Purpose:** Give the student a central command center for all their scholarship applications — at a glance, no confusion.

**Entry points:** Bottom navigation (logged in), post-bookmark prompt, direct URL `/dashboard`

**Layout:**
1. Greeting header (personalized)
2. Summary stats bar (total saved, due soon, submitted)
3. Active scholarships list (sorted by urgency)
4. Submitted scholarships (collapsed section)
5. Expired scholarships (collapsed section)
6. "Find more scholarships" CTA

**Components:**

| Component | State | Notes |
|-----------|-------|-------|
| Greeting | Dynamic | "Good morning, Tolu" |
| Stats bar | Dynamic | Total Saved · Due in 14 Days · Submitted |
| Scholarship row | Default / Urgent / Submitted / Expired | Each row: name, countdown, status, next action |
| Countdown badge | Green / Amber / Red | Green 30+ days, Amber 15-29, Red <15 |
| Status dropdown | 5 options | Not Started / In Progress / Documents Ready / Submitted / Withdrawn |
| Action plan link | Tap to expand | Shows backwards action plan for this scholarship |
| Find more CTA | Static | Shown at bottom of list |

**Empty state:** "You haven't saved any scholarships yet. Find your matches and bookmark them to track them here." with CTA to S-05.

**Edge cases:**
- All scholarships submitted: Celebrate — "You've submitted all your saved scholarships. Find your next opportunity."
- Scholarship deadline passed: Move to Expired section automatically
- No internet connection: Show cached data with "Last updated X hours ago" notice

**Success condition:** User can see all their scholarships, deadlines, and next actions at one glance.

---

## S-11 — Saved Scholarships

**Purpose:** A quick-access list of all bookmarked scholarships for easy browsing and re-evaluation.

**Entry points:** Bottom navigation, S-05 profile bar

**Layout:**
1. Page heading
2. Sort options (Fit Score / Deadline / Date Saved)
3. Scholarship cards list (same cards as S-05 but with status badge)
4. Empty state if none saved

**Difference from S-05:** Cards show application status badge instead of just fit score. Sorted by date saved by default.

**Success condition:** User can quickly find and access any saved scholarship.

---

## S-12 — Sign Up

**Purpose:** Convert a user who has experienced value into a registered account holder. As frictionless as possible.

**Entry points:** Bookmark prompt (not logged in), post-results prompt, nav bar

**Layout:**
1. Heading: "Save your matches — it's free"
2. Benefit summary (3 bullet points)
3. Google OAuth button (primary)
4. Divider "or"
5. Email input
6. Password input
7. Terms checkbox
8. Create Account button
9. "Already have an account? Log in" link

**Benefits shown:**
- Save your scholarship matches permanently
- Never miss a deadline — get reminders 30, 14, 7, and 2 days before
- Track your application progress in one place

**Interactions:**
- Google OAuth: Single tap signup — no additional fields
- Email: Standard input with real-time validation
- Password: Show/hide toggle — minimum 8 characters
- Create Account: Shows loading state → navigates to S-10 on success

**Edge cases:**
- Email already registered: "This email is already registered. Log in instead?" with link to S-13
- Google OAuth fails: Fall back to email form gracefully
- Weak password: Inline error before submit — do not wait for server response

**Success condition:** User creates an account and lands on S-10 Dashboard.

---

## S-13 — Log In

**Purpose:** Return a registered user to their account quickly.

**Entry points:** Nav bar log in link, sign up page link

**Layout:**
1. Heading: "Welcome back"
2. Google OAuth button
3. Divider "or"
4. Email input
5. Password input + show/hide
6. Forgot password link
7. Log In button
8. "Don't have an account? Get started" link

**Interactions:**
- Successful login: Redirect to S-10 Dashboard
- Failed login: "Incorrect email or password. Try again." — do not specify which field is wrong (security)
- Forgot password: Send reset email flow

**Success condition:** User logs in and reaches S-10 Dashboard within 30 seconds.

---

## S-14 — Profile Settings

**Purpose:** Allow users to update their academic profile at any time to improve their matches.

**Entry points:** Bottom nav profile icon, S-05 edit profile bar

**Layout:**
1. Page heading "My Profile"
2. Profile form (same fields as S-02, S-03, S-04 — all on one page for returning users)
3. Document uploads section
4. Save Changes button
5. Account section (email, password change, delete account)

**Interactions:**
- Save Changes: Validate all fields → save → re-run matching algorithm → show "Profile updated — your matches have been refreshed"
- Delete account: Confirmation modal — "Are you sure? This will delete all your data permanently." Two-step confirmation.

---

## S-15 — Notification Settings

**Purpose:** Give users control over how and when they hear from ScholarPath AI.

**Layout:**
1. Page heading "Notifications"
2. Email notifications section (toggles per notification type)
3. Browser notifications section (enable/disable)
4. Notification types with descriptions

**Notification types:**
- Deadline reminders (30, 14, 7, 2 days) — on by default
- New scholarship matches — on by default
- Weekly digest — off by default
- Application tips — off by default

---

## S-16 — Empty State (No Matches)

**Purpose:** Turn a disappointing zero-result moment into an actionable, encouraging next step.

**Entry points:** S-04 when no matches found

**Layout:**
1. Illustration (friendly, not sad)
2. Heading: "No matches yet"
3. Explanation (specific to why — e.g., "Your GPA is below the minimum for most scholarships in your chosen destinations")
4. Suggested adjustments (2-3 specific suggestions)
5. "Adjust your profile" CTA → S-02
6. "Browse all scholarships" secondary CTA → S-05 unfiltered

**Suggestions shown (dynamic based on profile):**
- "Try selecting 'Open to any destination' to see more scholarships"
- "Adding your language test score unlocks X more scholarships"
- "Masters scholarships in Germany have no GPA minimum — consider adding Germany"

**What to never show:**
- "No results found" alone — too abrupt
- Sad or discouraging imagery
- No path forward

**Success condition:** User adjusts their profile or explores broader results rather than abandoning.

