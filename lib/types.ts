export type Plan = 'free' | 'pro' | 'institution'
export type DegreeLevel = 'undergraduate' | 'masters' | 'phd' | 'other'
export type CoverageType = 'full' | 'partial' | 'tuition_only' | 'stipend_only'
export type ScholarshipCycle = 'annual' | 'biannual' | 'rolling' | 'one_time'
export type LegitimacyStatus = 'verified' | 'needs_review' | 'likely_scam' | 'expired'
export type BookmarkStatus = 'not_started' | 'in_progress' | 'documents_ready' | 'submitted' | 'withdrawn'

export interface Profile {
  id: string
  full_name: string | null
  nationality: string | null
  degree_level: DegreeLevel | null
  field_of_study: string | null
  gpa: number | null
  gpa_scale: number | null
  destinations: string[] | null
  open_to_any: boolean
  financial_need: boolean | null
  ielts_score: number | null
  toefl_score: number | null
  cv_url: string | null
  transcript_url: string | null
  plan: Plan
  created_at: string
  updated_at: string
}

export interface Institution {
  id: string
  name: string
  type: 'university' | 'government' | 'foundation' | 'ngo'
  country: string | null
  website: string | null
  verified: boolean
}

export interface Scholarship {
  id: string
  name: string
  slug: string
  institution_id: string | null
  description: string
  description_technical: string | null
  coverage: CoverageType
  coverage_details: Record<string, unknown> | null
  deadline: string
  cycle: ScholarshipCycle
  next_cycle_opens: string | null
  degree_levels: DegreeLevel[]
  fields: string[]
  gpa_minimum: number | null
  gpa_scale: number | null
  age_minimum: number | null
  age_maximum: number | null
  language_ielts_min: number | null
  language_toefl_min: number | null
  language_waiver: boolean
  official_url: string
  application_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ScholarshipCountry {
  scholarship_id: string
  country_code: string
  eligibility: string
}

export interface ScholarshipRequirement {
  id: string
  scholarship_id: string
  label: string
  plain_language: string
  technical: string | null
  is_required: boolean
  sort_order: number
}

export interface LegitimacyScore {
  id: string
  scholarship_id: string
  overall_score: number
  status: LegitimacyStatus
  check_official_source: boolean
  check_active_status: boolean
  check_deadline: boolean
  check_org_credibility: boolean
  check_no_payment: boolean
  check_contact_info: boolean
  check_domain_age: boolean
  check_consistent_info: boolean
  check_details: Record<string, unknown> | null
  verified_at: string | null
  next_check_at: string | null
}

export interface TypicalRecipient {
  id: string
  scholarship_id: string
  average_gpa: number | null
  average_gpa_scale: number | null
  acceptance_rate: number | null
  annual_applicants: number | null
  common_fields: string[] | null
  nationality_distribution: string | null
  typical_profile_summary: string | null
  data_year: number | null
}

export interface Bookmark {
  id: string
  user_id: string
  scholarship_id: string
  status: BookmarkStatus
  fit_score: number | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface MatchResult extends Scholarship {
  institution?: Institution | null
  legitimacy?: LegitimacyScore | null
  fit_score: number
  success_probability: number | null
  readiness_score: number | null
  match_explanation: string | null
  days_remaining: number
}

export interface ProfileDraft {
  nationality: string
  full_name: string
  degree_level: DegreeLevel
  field_of_study: string
  gpa: string
  gpa_scale: string
  ielts_score: string
  toefl_score: string
  destinations: string[]
  open_to_any: boolean
  financial_need: boolean
  cv_url: string | null
  transcript_url: string | null
}
