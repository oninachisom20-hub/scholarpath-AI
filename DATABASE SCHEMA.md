# 26 — Database Schema

> The complete PostgreSQL database schema for ScholarPath AI. All tables, columns, relationships, indexes, and Row Level Security policies.

---

## Entity Relationship Overview

```
users (Supabase Auth)
  │
  └── profiles (1:1)
        │
        ├── bookmarks (1:many)
        │     │
        │     └── scholarships (many:1)
        │
        └── notifications (1:many)

scholarships
  │
  ├── scholarship_countries (1:many) ──► countries
  ├── scholarship_requirements (1:many)
  ├── legitimacy_scores (1:1)
  ├── typical_recipients (1:1)
  └── institutions (many:1)

institutions
  └── scholarships (1:many)
```

---

## Tables

---

### `profiles`

Extends Supabase Auth users with application-specific data.

```sql
CREATE TABLE profiles (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name       TEXT,
  nationality     CHAR(2) NOT NULL,           -- ISO 3166-1 alpha-2 (e.g., 'NG')
  degree_level    TEXT NOT NULL               -- 'undergraduate' | 'masters' | 'phd'
                  CHECK (degree_level IN ('undergraduate', 'masters', 'phd', 'other')),
  field_of_study  TEXT NOT NULL,
  gpa             DECIMAL(4,2) NOT NULL,
  gpa_scale       DECIMAL(4,1) NOT NULL       -- 4.0 | 5.0 | 7.0 | 100
                  CHECK (gpa_scale IN (4.0, 5.0, 7.0, 100.0)),
  destinations    CHAR(2)[] NOT NULL DEFAULT '{}',  -- ISO country codes array
  open_to_any     BOOLEAN NOT NULL DEFAULT FALSE,
  financial_need  BOOLEAN,                    -- NULL = prefer not to say
  ielts_score     DECIMAL(3,1),               -- 0.0-9.0
  toefl_score     INTEGER,                    -- 0-120
  cv_url          TEXT,                       -- Supabase Storage URL
  transcript_url  TEXT,                       -- Supabase Storage URL
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
```

---

### `institutions`

Universities, foundations, and government bodies that award scholarships.

```sql
CREATE TABLE institutions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  type          TEXT NOT NULL
                CHECK (type IN ('university', 'government', 'foundation', 'ngo', 'corporate')),
  country       CHAR(2) NOT NULL,
  website       TEXT,
  verified      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- No RLS needed — public read, admin write only
```

---

### `scholarships`

The core scholarship database.

```sql
CREATE TABLE scholarships (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                  TEXT NOT NULL,
  slug                  TEXT UNIQUE NOT NULL,          -- URL-friendly name
  institution_id        UUID NOT NULL REFERENCES institutions(id),
  description           TEXT NOT NULL,                -- Plain language description
  description_technical TEXT,                         -- Original technical description
  coverage              TEXT NOT NULL
                        CHECK (coverage IN ('full', 'partial', 'tuition_only', 'stipend_only')),
  coverage_details      JSONB,                        -- {tuition, accommodation, living, travel, insurance}
  deadline              TIMESTAMPTZ NOT NULL,
  cycle                 TEXT NOT NULL
                        CHECK (cycle IN ('annual', 'biannual', 'rolling', 'one_time')),
  next_cycle_opens      TIMESTAMPTZ,
  degree_levels         TEXT[] NOT NULL,              -- ['masters', 'phd']
  fields                TEXT[] NOT NULL DEFAULT '{"all"}', -- ['engineering', 'sciences'] or ['all']
  gpa_minimum           DECIMAL(4,2),
  gpa_scale             DECIMAL(4,1),
  age_minimum           INTEGER,
  age_maximum           INTEGER,
  work_experience_years INTEGER,                      -- 0 = none required
  language_ielts_min    DECIMAL(3,1),
  language_toefl_min    INTEGER,
  language_waiver       BOOLEAN NOT NULL DEFAULT FALSE,
  return_obligation     BOOLEAN NOT NULL DEFAULT FALSE,
  official_url          TEXT NOT NULL,
  application_url       TEXT,
  is_active             BOOLEAN NOT NULL DEFAULT TRUE,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for matching performance
CREATE INDEX idx_scholarships_deadline ON scholarships(deadline) WHERE is_active = TRUE;
CREATE INDEX idx_scholarships_degree_levels ON scholarships USING GIN(degree_levels);
CREATE INDEX idx_scholarships_fields ON scholarships USING GIN(fields);
CREATE INDEX idx_scholarships_gpa ON scholarships(gpa_minimum, gpa_scale);

-- Public read access
ALTER TABLE scholarships ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Scholarships are publicly readable"
  ON scholarships FOR SELECT USING (TRUE);
```

---

### `scholarship_countries`

Which nationalities are eligible for each scholarship.

```sql
CREATE TABLE scholarship_countries (
  scholarship_id  UUID NOT NULL REFERENCES scholarships(id) ON DELETE CASCADE,
  country_code    CHAR(2) NOT NULL,           -- ISO 3166-1 alpha-2
  eligibility     TEXT NOT NULL DEFAULT 'eligible'
                  CHECK (eligibility IN ('eligible', 'ineligible', 'priority')),
  PRIMARY KEY (scholarship_id, country_code)
);

-- Index for fast nationality filtering
CREATE INDEX idx_scholarship_countries_country ON scholarship_countries(country_code);

-- Public read access
ALTER TABLE scholarship_countries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Country eligibility is publicly readable"
  ON scholarship_countries FOR SELECT USING (TRUE);
```

---

### `scholarship_requirements`

Detailed requirements for each scholarship in plain language.

```sql
CREATE TABLE scholarship_requirements (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scholarship_id  UUID NOT NULL REFERENCES scholarships(id) ON DELETE CASCADE,
  label           TEXT NOT NULL,              -- Short label: "Academic requirement"
  plain_language  TEXT NOT NULL,              -- User-facing: "You need a university degree"
  technical       TEXT,                       -- Original text from scholarship website
  is_required     BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order      INTEGER NOT NULL DEFAULT 0
);

-- Public read access
ALTER TABLE scholarship_requirements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Requirements are publicly readable"
  ON scholarship_requirements FOR SELECT USING (TRUE);
```

---

### `legitimacy_scores`

Automated and manual legitimacy checks for each scholarship.

```sql
CREATE TABLE legitimacy_scores (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scholarship_id        UUID UNIQUE NOT NULL REFERENCES scholarships(id) ON DELETE CASCADE,
  overall_score         INTEGER NOT NULL CHECK (overall_score BETWEEN 0 AND 100),
  status                TEXT NOT NULL
                        CHECK (status IN ('verified', 'needs_review', 'likely_scam', 'expired')),
  check_official_source BOOLEAN NOT NULL DEFAULT FALSE,
  check_active_status   BOOLEAN NOT NULL DEFAULT FALSE,
  check_deadline        BOOLEAN NOT NULL DEFAULT FALSE,
  check_org_credibility BOOLEAN NOT NULL DEFAULT FALSE,
  check_no_payment      BOOLEAN NOT NULL DEFAULT FALSE,
  check_contact_info    BOOLEAN NOT NULL DEFAULT FALSE,
  check_domain_age      BOOLEAN NOT NULL DEFAULT FALSE,
  check_consistent_info BOOLEAN NOT NULL DEFAULT FALSE,
  check_details         JSONB,               -- Detailed notes per check
  verified_by           TEXT NOT NULL DEFAULT 'automated'
                        CHECK (verified_by IN ('automated', 'manual', 'both')),
  verified_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  next_check_at         TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '7 days'
);

-- Public read access
ALTER TABLE legitimacy_scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Legitimacy scores are publicly readable"
  ON legitimacy_scores FOR SELECT USING (TRUE);
```

---

### `typical_recipients`

Historical data about past scholarship recipients — powers the Reality Check feature.

```sql
CREATE TABLE typical_recipients (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scholarship_id            UUID UNIQUE NOT NULL REFERENCES scholarships(id) ON DELETE CASCADE,
  average_gpa               DECIMAL(4,2),
  average_gpa_scale         DECIMAL(4,1),
  acceptance_rate           DECIMAL(6,4),    -- 0.0080 = 0.8%
  annual_applicants         INTEGER,
  common_fields             TEXT[],
  nationality_distribution  TEXT,
  typical_profile_summary   TEXT,
  data_year                 INTEGER,         -- Which award year this data is from
  data_source               TEXT
);

-- Public read access
ALTER TABLE typical_recipients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Recipient data is publicly readable"
  ON typical_recipients FOR SELECT USING (TRUE);
```

---

### `bookmarks`

User-saved scholarships with application tracking.

```sql
CREATE TABLE bookmarks (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scholarship_id  UUID NOT NULL REFERENCES scholarships(id) ON DELETE CASCADE,
  status          TEXT NOT NULL DEFAULT 'not_started'
                  CHECK (status IN (
                    'not_started', 'in_progress', 'documents_ready',
                    'submitted', 'withdrawn'
                  )),
  fit_score       INTEGER,                   -- Snapshot of fit score at time of saving
  notes           TEXT,                      -- User's personal notes
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, scholarship_id)           -- User can only bookmark each scholarship once
);

CREATE INDEX idx_bookmarks_user ON bookmarks(user_id);
CREATE INDEX idx_bookmarks_deadline ON bookmarks(user_id)
  INCLUDE (scholarship_id);

-- Row Level Security — users can only see and modify their own bookmarks
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own bookmarks"
  ON bookmarks FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own bookmarks"
  ON bookmarks FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookmarks"
  ON bookmarks FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookmarks"
  ON bookmarks FOR DELETE USING (auth.uid() = user_id);
```

---

### `deadline_reminders`

Tracks which reminder emails have been sent to prevent duplicates.

```sql
CREATE TABLE deadline_reminders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  bookmark_id     UUID NOT NULL REFERENCES bookmarks(id) ON DELETE CASCADE,
  reminder_type   TEXT NOT NULL
                  CHECK (reminder_type IN ('30_days', '14_days', '7_days', '2_days')),
  sent_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (bookmark_id, reminder_type)        -- Never send the same reminder twice
);

-- Row Level Security
ALTER TABLE deadline_reminders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own reminders"
  ON deadline_reminders FOR SELECT USING (auth.uid() = user_id);
```

---

### `match_cache`

Caches AI-generated match explanations to avoid re-generating them.

```sql
CREATE TABLE match_cache (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cache_key       TEXT UNIQUE NOT NULL,      -- hash of profile + scholarship_id
  explanation     TEXT NOT NULL,
  requirements_plain TEXT NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at      TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '30 days'
);

-- Auto-delete expired cache entries (run daily)
-- DELETE FROM match_cache WHERE expires_at < NOW();
```

---

## Key Relationships

```sql
-- Get all scholarships with their legitimacy status
SELECT
  s.id,
  s.name,
  s.deadline,
  ls.status as legitimacy_status,
  ls.overall_score as legitimacy_score
FROM scholarships s
JOIN legitimacy_scores ls ON s.id = ls.scholarship_id
WHERE s.is_active = TRUE
ORDER BY s.deadline ASC;

-- The core matching query
-- (simplified — full version includes fit score calculation)
SELECT DISTINCT
  s.id,
  s.name,
  s.deadline,
  s.coverage,
  ls.status as legitimacy_status,
  ls.overall_score as legitimacy_score,
  i.name as institution_name
FROM scholarships s
JOIN scholarship_countries sc ON s.id = sc.scholarship_id
JOIN legitimacy_scores ls ON s.id = ls.scholarship_id
JOIN institutions i ON s.institution_id = i.id
WHERE
  sc.country_code = 'NG'                          -- Nationality filter
  AND 'masters' = ANY(s.degree_levels)             -- Degree level filter
  AND s.deadline > NOW()                           -- Active only
  AND s.is_active = TRUE
  AND ls.status != 'likely_scam'                  -- Exclude scams
  AND (s.gpa_minimum IS NULL OR
       s.gpa_minimum <= 3.8)                       -- GPA filter (normalized)
ORDER BY s.deadline ASC;

-- Get a user's dashboard data
SELECT
  b.id as bookmark_id,
  b.status,
  b.fit_score,
  b.created_at as saved_at,
  s.id as scholarship_id,
  s.name,
  s.deadline,
  s.coverage,
  ls.status as legitimacy_status,
  (s.deadline::date - CURRENT_DATE) as days_remaining
FROM bookmarks b
JOIN scholarships s ON b.scholarship_id = s.id
JOIN legitimacy_scores ls ON s.id = ls.scholarship_id
WHERE b.user_id = auth.uid()
ORDER BY s.deadline ASC;
```

---

## Stored Functions

```sql
-- Function to automatically create a profile after signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to normalize GPA to a 5.0 scale for comparison
CREATE OR REPLACE FUNCTION normalize_gpa(gpa DECIMAL, scale DECIMAL)
RETURNS DECIMAL AS $$
BEGIN
  RETURN (gpa / scale) * 5.0;
END;
$$ LANGUAGE plpgsql IMMUTABLE;
```

---

## Seed Data Structure

For development and testing, seed data should include:

```sql
-- Minimum seed data for development
INSERT INTO institutions (name, type, country, website, verified) VALUES
  ('DAAD', 'government', 'DE', 'https://www.daad.de', TRUE),
  ('Chevening Secretariat', 'government', 'GB', 'https://www.chevening.org', TRUE),
  ('Commonwealth Scholarship Commission', 'government', 'GB', 'https://cscuk.fcdo.gov.uk', TRUE),
  ('MasterCard Foundation', 'foundation', 'CA', 'https://mastercardfdn.org', TRUE),
  ('African Development Bank', 'ngo', 'CI', 'https://www.afdb.org', TRUE);

-- At least 50 scholarships with full data
-- At least 200 scholarship_countries entries
-- Legitimacy scores for all scholarships
-- Typical recipient data for top 20 scholarships


## Migration Strategy

Database changes follow this process:

1. Write migration SQL in `/supabase/migrations/[timestamp]_[description].sql`
2. Test migration on local Supabase instance
3. Review migration for RLS compliance
4. Deploy to staging and verify
5. Deploy to production via `supabase db push`

Never modify the database directly in production — all changes must go through migrations.
---

## Premium / Monetization Tables

---

### `subscriptions`

Tracks all user subscription plans and payment status.

```sql
CREATE TABLE subscriptions (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan                  TEXT NOT NULL DEFAULT 'free'
                        CHECK (plan IN ('free', 'pro', 'institution')),
  status                TEXT NOT NULL DEFAULT 'active'
                        CHECK (status IN ('active', 'expired', 'cancelled', 'past_due')),
  paystack_reference    TEXT,
  paystack_customer_id  TEXT,
  paystack_plan_code    TEXT,
  amount_paid           INTEGER,              -- in kobo (₦2,500 = 250000 kobo)
  started_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at            TIMESTAMPTZ,
  cancelled_at          TIMESTAMPTZ,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for quick plan lookup
CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status) WHERE status = 'active';

-- Row Level Security
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own subscription"
  ON subscriptions FOR SELECT USING (auth.uid() = user_id);
```

---

### `payment_history`

Complete record of all payment transactions.

```sql
CREATE TABLE payment_history (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount                INTEGER NOT NULL,      -- in kobo
  currency              TEXT NOT NULL DEFAULT 'NGN',
  status                TEXT NOT NULL          -- 'success' | 'failed' | 'pending'
                        CHECK (status IN ('success', 'failed', 'pending')),
  paystack_reference    TEXT UNIQUE NOT NULL,
  plan                  TEXT NOT NULL,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE payment_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own payment history"
  ON payment_history FOR SELECT USING (auth.uid() = user_id);
```

---

### `sop_drafts`

Stores SOP drafts and AI feedback for Pro users.

```sql
CREATE TABLE sop_drafts (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scholarship_id    UUID NOT NULL REFERENCES scholarships(id),
  draft_text        TEXT NOT NULL,
  feedback          JSONB,                    -- AI feedback as structured JSON
  overall_score     INTEGER CHECK (overall_score BETWEEN 0 AND 100),
  version           INTEGER NOT NULL DEFAULT 1,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for quick retrieval
CREATE INDEX idx_sop_drafts_user_scholarship ON sop_drafts(user_id, scholarship_id);

-- Row Level Security
ALTER TABLE sop_drafts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own SOP drafts"
  ON sop_drafts FOR ALL USING (auth.uid() = user_id);
```

---

### `application_documents`

Tracks document readiness per scholarship for Pro users.

```sql
CREATE TABLE application_documents (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scholarship_id    UUID NOT NULL REFERENCES scholarships(id),
  document_type     TEXT NOT NULL
                    CHECK (document_type IN (
                      'transcript', 'cv', 'sop',
                      'recommendation_letter_1', 'recommendation_letter_2',
                      'language_score', 'passport', 'other'
                    )),
  status            TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'in_progress', 'complete')),
  file_url          TEXT,                     -- Supabase Storage URL
  notes             TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, scholarship_id, document_type)
);

-- Row Level Security
ALTER TABLE application_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own documents"
  ON application_documents FOR ALL USING (auth.uid() = user_id);
```

---

### `institution_accounts`

Institution-tier B2B accounts.

```sql
CREATE TABLE institution_accounts (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                  TEXT NOT NULL,
  type                  TEXT NOT NULL
                        CHECK (type IN ('university', 'ngo', 'corporate', 'school', 'consultancy')),
  admin_user_id         UUID NOT NULL REFERENCES auth.users(id),
  seat_limit            INTEGER NOT NULL DEFAULT 100,
  seats_used            INTEGER NOT NULL DEFAULT 0,
  plan_status           TEXT NOT NULL DEFAULT 'active',
  branding_logo_url     TEXT,
  custom_scholarships   BOOLEAN NOT NULL DEFAULT FALSE,
  api_access            BOOLEAN NOT NULL DEFAULT FALSE,
  subscription_id       UUID REFERENCES subscriptions(id),
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

### `institution_members`

Maps students to institution accounts.

```sql
CREATE TABLE institution_members (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id    UUID NOT NULL REFERENCES institution_accounts(id) ON DELETE CASCADE,
  user_id           UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  added_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (institution_id, user_id)
);
```

---

### Profile Plan Column Update

```sql
-- Add plan column to existing profiles table
ALTER TABLE profiles
ADD COLUMN plan TEXT NOT NULL DEFAULT 'free'
CHECK (plan IN ('free', 'pro', 'institution'));

-- Index for quick plan checks
CREATE INDEX idx_profiles_plan ON profiles(plan);

-- Function to check if user is Pro (used in RLS and API routes)
CREATE OR REPLACE FUNCTION is_pro_user(user_uuid UUID)
RETURNS BOOLEAN AS $$
  SELECT plan IN ('pro', 'institution')
  FROM profiles
  WHERE id = user_uuid;
$$ LANGUAGE sql STABLE SECURITY DEFINER;
```

---

### Key Premium Queries

```sql
-- Check if user is Pro before allowing Pro features
SELECT is_pro_user(auth.uid());

-- Get user's full subscription status
SELECT
  p.plan,
  s.status,
  s.expires_at,
  (s.expires_at::date - CURRENT_DATE) as days_remaining
FROM profiles p
LEFT JOIN subscriptions s ON p.id = s.user_id AND s.status = 'active'
WHERE p.id = auth.uid();

-- Check bookmark limit for free users
SELECT
  COUNT(*) as bookmark_count,
  CASE WHEN p.plan = 'free' THEN 3 ELSE NULL END as bookmark_limit
FROM bookmarks b
JOIN profiles p ON b.user_id = p.id
WHERE b.user_id = auth.uid()
GROUP BY p.plan;

-- Get document readiness for a scholarship (Pro feature)
SELECT
  scholarship_id,
  COUNT(*) FILTER (WHERE status = 'complete') as completed_docs,
  COUNT(*) as total_docs,
  ROUND(
    COUNT(*) FILTER (WHERE status = 'complete')::numeric /
    COUNT(*)::numeric * 100
  ) as readiness_percentage
FROM application_documents
WHERE user_id = auth.uid()
GROUP BY scholarship_id;