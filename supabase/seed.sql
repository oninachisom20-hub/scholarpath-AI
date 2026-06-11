-- Seed Data for ScholarPath AI
-- Created: 2026-06-11

-- 1. Insert Institutions
INSERT INTO public.institutions (id, name, type, country, website, verified, created_at) VALUES
('b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f1', 'Federal Ministry of Education', 'government', 'NG', 'https://education.gov.ng', true, now()),
('b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f2', 'Commonwealth Scholarship Commission', 'government', 'GB', 'https://cscuk.fcdo.gov.uk', true, now()),
('b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f3', 'Mastercard Foundation', 'foundation', 'CA', 'https://mastercardfdn.org', true, now()),
('b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f4', 'MTN Nigeria Foundation', 'foundation', 'NG', 'https://www.mtn.ng/foundation', true, now()),
('b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f5', 'University of Ibadan', 'university', 'NG', 'https://ui.edu.ng', true, now());

-- 2. Insert Scholarships
INSERT INTO public.scholarships (id, name, slug, institution_id, description, description_technical, coverage, coverage_details, deadline, cycle, next_cycle_opens, degree_levels, fields, gpa_minimum, gpa_scale, age_minimum, age_maximum, language_ielts_min, language_toefl_min, language_waiver, official_url, application_url, is_active, created_at, updated_at) VALUES
-- BEA Scholarship
('11111111-1111-1111-1111-111111111111', 'Bilateral Education Agreement (BEA) Scholarship', 'bilateral-education-agreement-bea-scholarship', 'b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f1', 
 'A fully funded award for Nigerian students to study in countries with active bilateral education agreements (Russia, Morocco, Hungary, etc.).',
 'Government-sponsored bilateral exchange program with complete tuition, monthly stipends, and medical insurance coverage.',
 'full', '{"allowance_monthly": 500, "tuition_paid": true, "insurance_paid": true}', now() + interval '45 days', 'annual', now() + interval '300 days', '{"undergraduate", "masters", "phd"}', '{"engineering", "medicine", "agriculture", "sciences"}', 4.00, 5.0, 18, 35, null, null, true, 'https://education.gov.ng/fsb', 'https://education.gov.ng/fsb/apply', true, now(), now()),

-- Commonwealth Masters Scholarship
('22222222-2222-2222-2222-222222222222', 'Commonwealth Masters Scholarships', 'commonwealth-masters-scholarships', 'b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f2',
 'Full financial support for postgraduate master studies in the United Kingdom for students from developing Commonwealth countries.',
 'UK government-sponsored postgraduate development funding covering tuition, travel, personal stipend, and thesis allowances.',
 'full', '{"allowance_monthly": 1300, "tuition_paid": true, "travel_allowance": 1200}', now() + interval '60 days', 'annual', now() + interval '280 days', '{"masters"}', '{"all"}', 4.00, 5.0, null, 40, 6.5, 90, false, 'https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships', null, true, now(), now()),

-- Mastercard Foundation Scholarship (Global)
('33333333-3333-3333-3333-333333333333', 'Mastercard Foundation Scholars Program', 'mastercard-foundation-scholars-program', 'b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f3',
 'Fully funded leadership scholarship for academically talented African students with significant financial need to study globally.',
 'Institutional partnership grants supporting undergraduate and master programs including full tuition, accommodation, health insurance, and leadership coaching.',
 'full', '{"allowance_monthly": 1000, "tuition_paid": true, "accommodation_paid": true}', now() + interval '90 days', 'annual', now() + interval '320 days', '{"undergraduate", "masters"}', '{"all"}', 4.20, 5.0, null, 29, 18, 32, null, null, true, 'https://mastercardfdn.org/all/scholars', null, true, now(), now()),

-- MTN Foundation Science & Tech Scholarship
('44444444-4444-4444-4444-444444444444', 'MTN Foundation Science & Technology Scholarship', 'mtn-foundation-science-technology-scholarship', 'b3c8f35c-7d9a-4e2e-bb9d-9cf94e9f73f4',
 'An annual cash grant of ₦200,000 for high-performing Nigerian university students studying STEM disciplines.',
 'Corporate social responsibility scholarship supporting undergraduate students in public Nigerian tertiary institutions.',
 'partial', '{"allowance_yearly": 200000, "currency": "NGN"}', now() + interval '14 days', 'annual', now() + interval '340 days', '{"undergraduate"}', '{"engineering", "computer science", "mathematics", "physics"}', 3.50, 5.0, null, null, null, null, true, 'https://www.mtn.ng/foundation/scholarships', null, true, now(), now());

-- 3. Insert Scholarship Eligible Countries
INSERT INTO public.scholarship_countries (scholarship_id, country_code, eligibility) VALUES
('11111111-1111-1111-1111-111111111111', 'NG', 'eligible'),
('22222222-2222-2222-2222-222222222222', 'NG', 'eligible'),
('22222222-2222-2222-2222-222222222222', 'GH', 'eligible'),
('22222222-2222-2222-2222-222222222222', 'KE', 'eligible'),
('33333333-3333-3333-3333-333333333333', 'NG', 'eligible'),
('33333333-3333-3333-3333-333333333333', 'GH', 'eligible'),
('33333333-3333-3333-3333-333333333333', 'KE', 'eligible'),
('33333333-3333-3333-3333-333333333333', 'ZA', 'eligible'),
('44444444-4444-4444-4444-444444444444', 'NG', 'eligible');

-- 4. Insert Scholarship Requirements
INSERT INTO public.scholarship_requirements (id, scholarship_id, label, plain_language, technical, is_required, sort_order) VALUES
-- BEA
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'Age Limit', 'Undergraduates must be between 18 and 22; postgraduates under 35.', 'undergraduates: 18-22 yrs; postgraduates: max 35 yrs', true, 1),
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WAEC/NECO results', 'A minimum of 5 As and Bs in your secondary school subjects.', '5 distinctions (A1-B3) in core WAEC subjects', true, 2),
-- Commonwealth
(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'First Class Degree', 'Must hold a First Class or strong Second Class Upper degree.', 'gpa >= 4.0/5.0 or equivalent upper second class', true, 1),
(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'Statement of Purpose (SOP)', 'Write an essay showing how your study will contribute to development in Nigeria.', '3-part development impact statement', true, 2),
-- Mastercard
(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'Proof of Financial Need', 'Provide documentation showing your household cannot afford university costs.', 'proof of household income < $2000/year', true, 1),
(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'Community Leadership', 'Write an essay showing past community volunteer leadership.', 'leadership statement 500 words', true, 2),
-- MTN
(gen_random_uuid(), '44444444-4444-4444-4444-444444444444', 'CGPA Verification', 'Must maintain a CGPA of 3.50/5.0 or 2.80/4.0.', 'minimum CGPA 3.5/5.0, verified by student portal transcript', true, 1),
(gen_random_uuid(), '44444444-4444-4444-4444-444444444444', 'Institution Type', 'Must be enrolled in a public federal or state university in Nigeria.', 'enrolled in accredited Nigerian public tertiary institutions', true, 2);

-- 5. Insert Legitimacy Scores
INSERT INTO public.legitimacy_scores (id, scholarship_id, overall_score, status, check_official_source, check_active_status, check_deadline, check_org_credibility, check_no_payment, check_contact_info, check_domain_age, check_consistent_info, check_details, verified_at, next_check_at) VALUES
('55555555-5555-5555-5555-555555555555', '11111111-1111-1111-1111-111111111111', 95, 'verified', true, true, true, true, true, true, true, true, '{"notes": "Verified ministry release. All credentials verified."}', now(), now() + interval '30 days'),
('66666666-6666-6666-6666-666666666666', '22222222-2222-2222-2222-222222222222', 100, 'verified', true, true, true, true, true, true, true, true, '{"notes": "UK Gov official program. Full legitimacy assured."}', now(), now() + interval '60 days'),
('77777777-7777-7777-7777-777777777777', '33333333-3333-3333-3333-333333333333', 98, 'verified', true, true, true, true, true, true, true, true, '{"notes": "Mastercard Foundation program. Officially verified."}', now(), now() + interval '45 days'),
('88888888-8888-8888-8888-888888888888', '44444444-4444-4444-4444-444444444444', 90, 'verified', true, true, true, true, true, true, true, true, '{"notes": "MTN Foundation annual scholarship. Verified corporate sponsorship."}', now(), now() + interval '15 days');

-- 6. Insert Typical Recipients
INSERT INTO public.typical_recipients (id, scholarship_id, average_gpa, average_gpa_scale, acceptance_rate, annual_applicants, common_fields, nationality_distribution, typical_profile_summary, data_year) VALUES
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 4.50, 5.0, 0.0800, 25000, '{"engineering", "medicine"}', '100% Nigerian nationals', 'Academically excellent students with a focus on engineering or healthcare, often from public secondary schools.', 2025),
(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 4.70, 5.0, 0.0150, 45000, '{"development studies", "public health", "agriculture"}', '54 countries, Nigeria is top 3', 'First Class honors graduates who demonstrate strong volunteer leadership and clear career alignment to national development.', 2025),
(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 4.65, 5.0, 0.0080, 80000, '{"all"}', 'Sub-Saharan African countries', 'Exceptional students from low-income communities who have led impactful local community development initiatives.', 2025),
(gen_random_uuid(), '44444444-4444-4444-4444-444444444444', 4.30, 5.0, 0.1200, 10000, '{"computer science", "engineering"}', '100% Nigerian students at local public universities', 'Undergraduate STEM students who maintain a strong CGPA, typically studying in major federal and state universities.', 2025);
