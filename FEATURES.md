---

## PREMIUM FEATURES (Scholar Pro — ₦2,500/month)

---

## F8 — Unlimited Scholarship Saves

**User Story:**
> As a serious applicant applying to 8–12 scholarships, I need to save more than 3 scholarships so I can track all my applications in one place.

**Free limit:** 3 saved scholarships
**Pro:** Unlimited saves

**Trigger:** When free user tries to save their 4th scholarship, show upgrade bottom sheet.

**Gate message:**
> *"You've reached your 3-scholarship limit. Scholar Pro gives you unlimited saves and never lets you miss a deadline."*

**Implementation:**
- `bookmarks_limit` column on profiles table: `3` for free, `null` (unlimited) for pro
- Check limit before insert on `POST /api/bookmarks`
- Return `{ error: 'limit_reached', upgrade_url: '/upgrade' }` when limit hit

---

## F9 — AI SOP Coach

**User Story:**
> As a student who does not know how to write a scholarship essay, I want AI feedback on my Statement of Purpose that is specific to each scholarship's values — not generic advice.

**Free:** Not available (teaser shown — first piece of feedback blurred)
**Pro:** Full scholarship-specific SOP analysis

**What it does:**
- Student pastes SOP draft into text field
- AI analyzes against that specific scholarship's stated values and priorities
- Returns overall score (0–100)
- Returns 3–5 specific, actionable improvement suggestions with section-level targeting
- Shows keyword alignment: which of the scholarship's priority keywords appear or are missing
- Highlights weak sections with targeted rewrite suggestions

**Gating approach:**
Free users see the SOP Coach button and can open it. They see a preview of their first piece of feedback — blurred. Below: *"Upgrade to Scholar Pro to see your full essay analysis."*

**API endpoint:** `POST /api/sop-coach` (Pro users only)

**Data stored:** `sop_drafts` table — user_id, scholarship_id, draft_text, feedback JSONB, overall_score, version

---

## F10 — Full Reality Check Data

**User Story:**
> As a serious applicant, I need the full comparison data — not just a label — so I can make informed decisions about where to invest my time.

**Free:** Probability label only (Strong Fit / Moderate Fit / Reach / Not Realistic)
**Pro:** Full data table including:
- Your GPA vs. average recipient GPA
- Acceptance rate
- Annual applicant count
- Nationality breakdown of past winners
- Most common fields among past winners
- Specific gap analysis with improvement path

**Gating approach:**
Free users see the probability label and a teaser row showing blurred data: *"See the full comparison — upgrade to Scholar Pro."*

---

## F11 — Advanced Deadline Tracker with Backwards Action Plan

**User Story:**
> As a student managing multiple applications, I need more than a countdown — I need a step-by-step plan that tells me exactly what to do today, this week, and this month.

**Free:** Countdown timer only
**Pro:** Auto-generated backwards action plan based on deadline date and readiness score

**Example output (47-day deadline):**
```
Today:   Request recommendation letters from supervisor
Day 7:   Request official transcript from institution
Day 14:  Update CV for this scholarship
Day 21:  Complete first SOP draft
Day 30:  Revise SOP based on feedback
Day 35:  Compile all documents
Day 42:  Final review and proofread
Day 45:  Submit (2 days before deadline)
```

**Plan is dynamic:** Changes based on current readiness score — if transcript is already uploaded, that step is removed.

---

## F12 — Application Document Checklist

**User Story:**
> As a student applying to multiple scholarships simultaneously, I need to track which documents I have, which are missing, and upload them directly — per scholarship.

**Free:** Requirements list (read only, no tracking)
**Pro:**
- Interactive checklist — check off items as completed
- Upload documents directly into app
- Document readiness percentage per scholarship
- Cross-scholarship document view — see which documents are missing across all saved scholarships

**Data stored:** `application_documents` table — user_id, scholarship_id, document_type, status, file_url, notes

---

## F13 — Priority Deadline Reminders

**User Story:**
> As a student who has missed deadlines before, I need reminders early enough to actually do something about them — not just 2 days before.

**Free:** Email reminders at 14 days and 2 days before deadline
**Pro:**
- Email + push notifications at 30, 14, 7, and 2 days
- Custom reminder — student sets their own alert date
- Task-level reminder: "Today your action plan says: request recommendation letters"
- WhatsApp reminder option (Nigeria-specific behavior)

---

## F14 — Scholarship Comparison Tool

**User Story:**
> As a student with 6+ saved scholarships, I need to compare them side by side so I can decide which ones to invest the most effort in.

**Free:** View scholarships individually only
**Pro:** Compare 2–3 scholarships side by side:
- Requirements compared column by column
- Coverage type comparison
- Readiness score per scholarship
- Reality check probability per scholarship
- Competitiveness ranking
- "Which should I focus on first?" AI recommendation

**Trigger:** "Compare" button on scholarship cards (greyed out for free users with tooltip: "Compare scholarships side by side — upgrade to Scholar Pro")

---

## Premium Feature Summary

| Feature | Free | Pro (₦2,500/mo) |
|---------|------|-----------------|
| Scholarship matching | ✓ Unlimited | ✓ Unlimited |
| Legitimacy score | ✓ All | ✓ All |
| Save scholarships | 3 max | ✓ Unlimited |
| Deadline tracker | Countdown only | ✓ Full action plan |
| Reality check | Label only | ✓ Full data table |
| SOP Coach | ✗ | ✓ Scholarship-specific |
| Document checklist | ✗ | ✓ Interactive + upload |
| Deadline reminders | 14d + 2d | ✓ 30/14/7/2 + custom |
| Comparison tool | ✗ | ✓ Side by side |