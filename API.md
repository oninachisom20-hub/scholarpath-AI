---

## Premium API Endpoints

All Pro-gated endpoints return `403` with `{ error: 'Pro feature', upgrade_url: '/upgrade' }` for free users.

---

### POST /api/payments/initialize

**Description:** Initialize a Paystack payment session for Scholar Pro upgrade.

**Authentication:** Required

**Request:**
```typescript
POST /api/payments/initialize
Authorization: Bearer <token>

{
  "plan": "scholar_pro",
  "interval": "monthly"
}
```

**Response — Success (200):**
```typescript
{
  "authorization_url": "https://checkout.paystack.com/xxx",
  "access_code": "xxx",
  "reference": "SP-1234567890-uuid"
}
```

---

### POST /api/payments/verify

**Description:** Verify a Paystack payment and activate Pro plan. Always called server-side — never trust client confirmation.

**Authentication:** Required

**Request:**
```typescript
POST /api/payments/verify
Authorization: Bearer <token>

{
  "reference": "SP-1234567890-uuid"
}
```

**Response — Success (200):**
```typescript
{
  "success": true,
  "plan": "pro",
  "expires_at": "2026-07-27T12:00:00Z",
  "message": "Welcome to Scholar Pro!"
}
```

**Response — Failed (400):**
```typescript
{
  "success": false,
  "error": "Payment verification failed"
}
```

---

### POST /api/payments/webhook

**Description:** Paystack webhook endpoint — handles subscription renewals and cancellations. Secured by signature verification.

**Authentication:** Paystack HMAC signature (not JWT)

**Events handled:**
- `charge.success` → Extend subscription by 1 month
- `subscription.disable` → Downgrade user to free plan

---

### POST /api/sop-coach

**Description:** Submit an essay draft and receive scholarship-specific AI feedback. Pro users only.

**Authentication:** Required + Pro plan required

**Request:**
```typescript
POST /api/sop-coach
Authorization: Bearer <token>

{
  "scholarship_id": "sch_daad_001",
  "draft_text": "My name is Tolu Adeyemi and I am applying...",
  "version": 1
}
```

**Response — Success (200):**
```typescript
{
  "overall_score": 68,
  "strengths": [
    "Clear academic background statement",
    "Specific research goals mentioned"
  ],
  "improvements": [
    {
      "section": "Motivation",
      "issue": "Does not mention DAAD's sustainability focus",
      "suggestion": "Add one sentence connecting your CS work to sustainable development — DAAD prioritizes this in their selection",
      "priority": "high"
    },
    {
      "section": "Future Goals",
      "issue": "Goals are vague — 'make an impact in tech' is too generic",
      "suggestion": "Name a specific problem in Nigeria you plan to solve with your Masters degree",
      "priority": "high"
    }
  ],
  "keyword_alignment": {
    "present": ["innovation", "academic excellence"],
    "missing": ["sustainability", "community impact", "international cooperation"],
    "recommendation": "Incorporate 'sustainability' and 'community impact' — these appear in DAAD's selection criteria"
  },
  "draft_id": "sop_draft_uuid"
}
```

**Response — Free user (403):**
```typescript
{
  "error": "Pro feature",
  "message": "AI SOP Coach requires Scholar Pro",
  "upgrade_url": "/upgrade",
  "preview": {
    "first_improvement": {
      "section": "Motivation",
      "issue": "...", // blurred in UI

### GET /api/comparison

**Description:** Get side-by-side comparison data for 2–3 scholarships. Pro users only.

**Authentication:** Required + Pro plan required

**Request:**
```
GET /api/comparison?ids=sch_001,sch_002,sch_003
Authorization: Bearer <token>
```

**Response — Success (200):**
```typescript
{
  "scholarships": [
    {
      "id": "sch_daad_001",
      "name": "DAAD Scholarship",
      "coverage": "full",
      "deadline_days": 47,
      "fit_score": 87,
      "legitimacy_status": "verified",
      "readiness_score": 65,
      "reality_check": "moderate_fit",
      "acceptance_rate": 0.12,
      "gpa_minimum": 3.5,
      "language_requirement": "IELTS 6.5"
    }
    // ... up to 3 scholarships
  ],
  "recommendation": {
    "focus_first": "sch_daad_001",
    "reason": "Highest fit score, most realistic given your profile, and deadline gives you enough time"


### GET /api/subscription/status

**Description:** Get current user's subscription status and plan details.

**Authentication:** Required

**Response:**
```typescript
{
  "plan": "pro",
  "status": "active",
  "expires_at": "2026-07-27T12:00:00Z",
  "days_remaining": 30,
  "features": {
    "unlimited_saves": true,
    "sop_coach": true,
    "full_reality_check": true,
    "action_plan": true,
    "document_checklist": true,
    "priority_reminders": true,
    "comparison_tool": true

### POST /api/subscription/cancel

**Description:** Cancel Pro subscription — takes effect at end of current billing period.

**Authentication:** Required

**Response:**
```typescript
{
  "success": true,
  "message": "Your Scholar Pro subscription will end on June 27, 2026. You will retain Pro access until then.",
  "ends_at": "2026-06-27T12:00:00Z"
