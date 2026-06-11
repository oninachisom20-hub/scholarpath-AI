# 15 — Risks & Mitigations

---

## Risk Register

| # | Risk | Likelihood | Impact | Priority |
|---|------|-----------|--------|----------|
| R1 | Scholarship data becomes outdated quickly | High | High | Critical |
| R2 | AI matching returns irrelevant results | Medium | High | High |
| R3 | Students distrust a new platform | High | High | High |
| R4 | Low profile completion rate | Medium | High | High |
| R5 | Reality Check feature feels discouraging | Medium | Medium | Medium |
| R6 | Email reminders marked as spam | Medium | Medium | Medium |
| R7 | Privacy concerns about document uploads | Medium | High | High |
| R8 | Competition adds similar features | Low | Medium | Low |
| R9 | Usability test reveals major flow problems | Medium | High | High |
| R10 | Scope creep delays MVP | Medium | High | Medium |

---

## Detailed Risk Analysis

### R1 — Scholarship Data Becomes Outdated

**Risk:** Scholarships are added, closed, and modified constantly. If ScholarPath shows expired or incorrect information, it damages trust irreparably.

**Likelihood:** High — scholarship cycles change every 6–12 months  
**Impact:** High — showing an expired scholarship wastes months of a student's time

**Mitigations:**
- Weekly automated deadline checks via web scraping
- "Last verified" date shown prominently on every scholarship card
- User-reported flag button: "This scholarship seems outdated"
- Editorial team reviews flagged scholarships within 48 hours
- Automated dead-link detection daily

---

### R2 — AI Matching Returns Irrelevant Results

**Risk:** If the AI recommends scholarships that users clearly do not qualify for, the core value proposition fails and users leave.

**Likelihood:** Medium — AI matching requires good training data and well-defined rules  
**Impact:** High — core product failure

**Mitigations:**
- Hard eligibility filters applied before AI scoring (nationality, degree level, GPA minimum)
- User rating on each match: "Was this relevant?" — feedback improves algorithm
- "Why was this recommended?" explanation builds transparency
- A/B test matching algorithm improvements against relevance rating metric
- Manual audit of top 50 recommendations monthly

---

### R3 — Students Distrust a New Platform

**Risk:** Students have been burned by fake scholarships, scam agents, and misleading platforms. A new unknown product starts with zero trust.

**Likelihood:** High — skepticism is the default in this market  
**Impact:** High — no adoption without trust

**Mitigations:**
- Nigeria specifically mentioned in hero copy — signals this is for them
- Legitimacy score is the first differentiating feature students see
- Show verifiable source links, not just badges
- Real student testimonials on landing page (with names, institution, scholarship won)
- "Verified Scholarships Only" messaging prominent on landing
- No payment ever required — stated explicitly
- Privacy policy linked in footer and referenced during signup

---

### R4 — Low Profile Completion Rate

**Risk:** Students abandon the profile form before completing it, reducing match quality and losing users before they experience value.

**Likelihood:** Medium — long forms have high abandonment rates  
**Impact:** High — incomplete profile = poor matching = no value delivered

**Mitigations:**
- Only 7 required fields — shorter than most signup forms
- 3-step wizard breaks form into manageable chunks
- "About 3 minutes" estimate shown upfront
- Progress bar shows completion momentum
- Auto-save after each step — returning users continue where they left off
- Optional fields clearly marked — no pressure to complete everything
- Show a teaser of potential results after step 2 to motivate completion

---

### R5 — Reality Check Feels Discouraging

**Risk:** Students who see a low success probability may feel defeated and disengage entirely rather than applying to better-fit scholarships.

**Likelihood:** Medium — negative feedback is always risky  
**Impact:** Medium — reduces engagement but is recoverable

**Mitigations:**
- Always pair a low Reality Check score with 3 alternative "strong fit" scholarships
- Use constructive framing: "This is a reach — here is how students like you have won it"
- Label as "Reach" not "Low probability" — aspirational language
- Design the Reality Check section with warm, supportive visual treatment
- Never show Reality Check without also showing a "Strong Fit" alternative
- User research to test language before launch

---

### R6 — Email Reminders Marked as Spam

**Risk:** If ScholarPath's reminder emails are marked as spam, they never reach students, defeating the deadline tracking feature.

**Likelihood:** Medium — new sending domains are often treated with suspicion  
**Impact:** Medium — reminders still visible in app; email is supplementary

**Mitigations:**
- Use established email provider (Resend or SendGrid) with warm IP reputation
- Plain-text email option available (reduces spam classification)
- SPF, DKIM, DMARC records configured correctly
- "Add to contacts" prompt in first email
- In-app notification alternative for users who prefer not to use email
- Monitor spam rate closely — pause sending if rate exceeds 0.3%

---

### R7 — Privacy Concerns About Document Uploads

**Risk:** Students may be reluctant to upload transcripts and CVs to an unknown platform — a significant concern in a market where data privacy awareness is growing.

**Likelihood:** Medium — document upload is optional but valuable  
**Impact:** High — if students distrust the upload feature, matching quality suffers

**Mitigations:**
- Document upload is optional — clearly marked with "Optional — improves your matches"
- Explain exactly how documents are used: "We use your CV to improve scholarship matching. We never share it."
- Document storage is encrypted — communicate this clearly
- Users can delete uploaded documents at any time from settings
- Auto-delete documents after 12 months of inactivity
- GDPR-compliant data practices with full account deletion option

---

### R8 — Competition Adds Similar Features

**Risk:** Established platforms (Fastweb, ScholarshipOwl) add legitimacy scores or Africa-specific features, reducing ScholarPath's differentiation.

**Likelihood:** Low — large platforms are slow to adapt and their data infrastructure is US-centric  
**Impact:** Medium — differentiation narrows but core market advantage remains

**Mitigations:**
- Build community and word-of-mouth moat early (hard to replicate)
- Focus on depth of Nigeria/Africa coverage that large platforms cannot easily replicate
- Invest in scholarship data quality — a structural moat
- Build the SOP coach (Phase 2) before competitors can — guidance is harder to replicate than search

---

### R9 — Usability Test Reveals Major Flow Problems

**Risk:** Testing the prototype reveals that core flows are confusing, requiring significant redesign that delays the capstone submission.

**Likelihood:** Medium — first versions always have usability issues  
**Impact:** High — major redesign mid-project is stressful and time-consuming

**Mitigations:**
- Conduct informal "hallway tests" on wireframes before investing in hi-fi
- Test with 1 person on low-fi before investing in hi-fi
- Build 2 buffer days after each usability test for iteration
- Focus testing on the core flow only — not edge cases
- Document all findings immediately after each session

---

### R10 — Scope Creep Delays MVP

**Risk:** Adding features beyond the MVP scope (SOP coach, comparison tool, community feed) delays completion of the core 16 screens.

**Likelihood:** Medium — this is a common pattern in design projects  
**Impact:** High — capstone submission requires MVP completion

**Mitigations:**
- Refer to MVP scope document (07-mvp-scope.md) before adding any feature
- Any addition requires removing something of equal scope from the MVP
- Weekly scope check: "Am I working on MVP or Phase 2?"
- Phase 2 features documented separately — they are captured, not lost
- Supervisor check-in at end of Week 5 to assess scope health