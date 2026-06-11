-- Migration: Initial Schema for ScholarPath AI
-- Created: 2026-06-11

-- Enable UUID generation extension
create extension if not exists "uuid-ossp";

-- 1. Create Stored Helper Functions
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

create or replace function public.normalize_gpa(gpa numeric, scale numeric)
returns numeric as $$
begin
    if scale <= 0 then
        return 0.0;
    end if;
    return round((gpa / scale) * 5.0, 2);
end;
$$ language plpgsql immutable;

-- 2. Create Profiles Table (dependent on auth.users)
create table public.profiles (
    id uuid references auth.users on delete cascade primary key,
    full_name text,
    nationality char(2),
    degree_level text check (degree_level in ('undergraduate', 'masters', 'phd', 'other')),
    field_of_study text,
    gpa decimal(4,2),
    gpa_scale decimal(4,1) check (gpa_scale in (4.0, 5.0, 7.0, 100.0)),
    destinations char(2)[],
    open_to_any boolean default false,
    financial_need boolean,
    ielts_score decimal(3,1),
    toefl_score integer,
    cv_url text,
    transcript_url text,
    plan text default 'free' check (plan in ('free', 'pro', 'institution')),
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- Enable RLS on Profiles
alter table public.profiles enable row level security;

-- Policies for Profiles
create policy "Allow users to read their own profile" on public.profiles
    for select using (auth.uid() = id);

create policy "Allow users to update their own profile" on public.profiles
    for update using (auth.uid() = id);

create policy "Allow users to insert their own profile" on public.profiles
    for insert with check (auth.uid() = id);

-- Stored function for auth.users trigger
create or replace function public.handle_new_user()
returns trigger as $$
begin
    insert into public.profiles (id, full_name, nationality, degree_level, plan)
    values (
        new.id,
        coalesce(new.raw_user_meta_data->>'full_name', ''),
        coalesce(new.raw_user_meta_data->>'nationality', 'NG'),
        coalesce(new.raw_user_meta_data->>'degree_level', 'undergraduate'),
        'free'
    );
    return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile when auth.users is created
create or replace trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- Trigger for profiles updated_at
create trigger update_profiles_updated_at
    before update on public.profiles
    for each row execute procedure public.update_updated_at_column();

-- Pro user helper function
create or replace function public.is_pro_user(user_uuid uuid)
returns boolean as $$
declare
    user_plan text;
begin
    select plan into user_plan from public.profiles where id = user_uuid;
    return (user_plan in ('pro', 'institution'));
end;
$$ language plpgsql security definer;


-- 3. Create Institutions Table
create table public.institutions (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    type text check (type in ('university', 'government', 'foundation', 'ngo')),
    country char(2),
    website text,
    verified boolean default false,
    created_at timestamptz default now()
);

alter table public.institutions enable row level security;
create policy "Allow public read access to institutions" on public.institutions
    for select using (true);


-- 4. Create Scholarships Table
create table public.scholarships (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    slug text unique not null,
    institution_id uuid references public.institutions on delete cascade,
    description text not null,
    description_technical text,
    coverage text check (coverage in ('full', 'partial', 'tuition_only', 'stipend_only')),
    coverage_details jsonb,
    deadline timestamptz not null,
    cycle text check (cycle in ('annual', 'biannual', 'rolling', 'one_time')),
    next_cycle_opens timestamptz,
    degree_levels text[] not null,
    fields text[] default '{"all"}',
    gpa_minimum decimal(4,2),
    gpa_scale decimal(4,1),
    age_minimum integer,
    age_maximum integer,
    language_ielts_min decimal(3,1),
    language_toefl_min integer,
    language_waiver boolean default false,
    official_url text not null,
    application_url text,
    is_active boolean default true,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

alter table public.scholarships enable row level security;
create policy "Allow public read access to scholarships" on public.scholarships
    for select using (true);

create trigger update_scholarships_updated_at
    before update on public.scholarships
    for each row execute procedure public.update_updated_at_column();


-- 5. Create Scholarship Countries Table
create table public.scholarship_countries (
    scholarship_id uuid references public.scholarships on delete cascade,
    country_code char(2),
    eligibility text default 'eligible',
    primary key (scholarship_id, country_code)
);

alter table public.scholarship_countries enable row level security;
create policy "Allow public read access to scholarship countries" on public.scholarship_countries
    for select using (true);


-- 6. Create Scholarship Requirements Table
create table public.scholarship_requirements (
    id uuid primary key default gen_random_uuid(),
    scholarship_id uuid references public.scholarships on delete cascade,
    label text not null,
    plain_language text not null,
    technical text,
    is_required boolean default true,
    sort_order integer default 0
);

alter table public.scholarship_requirements enable row level security;
create policy "Allow public read access to scholarship requirements" on public.scholarship_requirements
    for select using (true);


-- 7. Create Legitimacy Scores Table
create table public.legitimacy_scores (
    id uuid primary key default gen_random_uuid(),
    scholarship_id uuid unique references public.scholarships on delete cascade,
    overall_score integer check (overall_score >= 0 and overall_score <= 100),
    status text check (status in ('verified', 'needs_review', 'likely_scam', 'expired')),
    check_official_source boolean not null,
    check_active_status boolean not null,
    check_deadline boolean not null,
    check_org_credibility boolean not null,
    check_no_payment boolean not null,
    check_contact_info boolean not null,
    check_domain_age boolean not null,
    check_consistent_info boolean not null,
    check_details jsonb,
    verified_at timestamptz,
    next_check_at timestamptz
);

alter table public.legitimacy_scores enable row level security;
create policy "Allow public read access to legitimacy scores" on public.legitimacy_scores
    for select using (true);


-- 8. Create Typical Recipients Table
create table public.typical_recipients (
    id uuid primary key default gen_random_uuid(),
    scholarship_id uuid unique references public.scholarships on delete cascade,
    average_gpa decimal(4,2),
    average_gpa_scale decimal(4,1),
    acceptance_rate decimal(6,4),
    annual_applicants integer,
    common_fields text[],
    nationality_distribution text,
    typical_profile_summary text,
    data_year integer
);

alter table public.typical_recipients enable row level security;
create policy "Allow public read access to typical recipients" on public.typical_recipients
    for select using (true);


-- 9. Create Bookmarks Table
create table public.bookmarks (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users on delete cascade not null,
    scholarship_id uuid references public.scholarships on delete cascade not null,
    status text default 'not_started' check (status in ('not_started', 'in_progress', 'documents_ready', 'submitted', 'withdrawn')),
    fit_score integer check (fit_score >= 0 and fit_score <= 100),
    notes text,
    created_at timestamptz default now(),
    updated_at timestamptz default now(),
    unique (user_id, scholarship_id)
);

alter table public.bookmarks enable row level security;

create policy "Allow users to read own bookmarks" on public.bookmarks
    for select using (auth.uid() = user_id);

create policy "Allow users to insert own bookmarks" on public.bookmarks
    for insert with check (auth.uid() = user_id);

create policy "Allow users to update own bookmarks" on public.bookmarks
    for update using (auth.uid() = user_id);

create policy "Allow users to delete own bookmarks" on public.bookmarks
    for delete using (auth.uid() = user_id);

create trigger update_bookmarks_updated_at
    before update on public.bookmarks
    for each row execute procedure public.update_updated_at_column();


-- 10. Create Deadline Reminders Table
create table public.deadline_reminders (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users on delete cascade not null,
    bookmark_id uuid references public.bookmarks on delete cascade not null,
    reminder_type text check (reminder_type in ('30_days', '14_days', '7_days', '2_days')),
    sent_at timestamptz,
    unique (bookmark_id, reminder_type)
);

alter table public.deadline_reminders enable row level security;

create policy "Allow users to read own reminders" on public.deadline_reminders
    for select using (auth.uid() = user_id);


-- 11. Create Match Cache Table (Internal cache, no RLS needed)
create table public.match_cache (
    id uuid primary key default gen_random_uuid(),
    cache_key text unique not null,
    explanation text not null,
    requirements_plain text not null,
    created_at timestamptz default now(),
    expires_at timestamptz default (now() + interval '30 days')
);


-- 12. Create Subscriptions Table
create table public.subscriptions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users on delete cascade not null,
    plan text check (plan in ('free', 'pro', 'institution')),
    status text check (status in ('active', 'expired', 'cancelled', 'past_due')),
    paystack_reference text,
    paystack_customer_id text,
    amount_paid integer,
    started_at timestamptz not null,
    expires_at timestamptz,
    cancelled_at timestamptz,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

alter table public.subscriptions enable row level security;

create policy "Allow users to read own subscriptions" on public.subscriptions
    for select using (auth.uid() = user_id);

create trigger update_subscriptions_updated_at
    before update on public.subscriptions
    for each row execute procedure public.update_updated_at_column();


-- 13. Create Payment History Table
create table public.payment_history (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users on delete cascade not null,
    amount integer not null,
    currency text default 'NGN',
    status text check (status in ('success', 'failed', 'pending')),
    paystack_reference text unique not null,
    plan text not null,
    created_at timestamptz default now()
);

alter table public.payment_history enable row level security;

create policy "Allow users to read own payment history" on public.payment_history
    for select using (auth.uid() = user_id);


-- 14. Create SOP Drafts Table
create table public.sop_drafts (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users on delete cascade not null,
    scholarship_id uuid references public.scholarships on delete cascade not null,
    draft_text text not null,
    feedback jsonb,
    overall_score integer check (overall_score >= 0 and overall_score <= 100),
    version integer default 1,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

alter table public.sop_drafts enable row level security;

create policy "Allow users to read own SOP drafts" on public.sop_drafts
    for select using (auth.uid() = user_id);

create policy "Allow users to insert own SOP drafts" on public.sop_drafts
    for insert with check (auth.uid() = user_id);

create policy "Allow users to update own SOP drafts" on public.sop_drafts
    for update using (auth.uid() = user_id);

create policy "Allow users to delete own SOP drafts" on public.sop_drafts
    for delete using (auth.uid() = user_id);

create trigger update_sop_drafts_updated_at
    before update on public.sop_drafts
    for each row execute procedure public.update_updated_at_column();


-- 15. Create Application Documents Table
create table public.application_documents (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users on delete cascade not null,
    scholarship_id uuid references public.scholarships on delete cascade not null,
    document_type text check (document_type in ('transcript', 'cv', 'sop', 'recommendation_letter_1', 'recommendation_letter_2', 'language_score', 'passport', 'other')),
    status text default 'pending' check (status in ('pending', 'in_progress', 'complete')),
    file_url text,
    notes text,
    created_at timestamptz default now(),
    updated_at timestamptz default now(),
    unique (user_id, scholarship_id, document_type)
);

alter table public.application_documents enable row level security;

create policy "Allow users to read own documents" on public.application_documents
    for select using (auth.uid() = user_id);

create policy "Allow users to insert own documents" on public.application_documents
    for insert with check (auth.uid() = user_id);

create policy "Allow users to update own documents" on public.application_documents
    for update using (auth.uid() = user_id);

create policy "Allow users to delete own documents" on public.application_documents
    for delete using (auth.uid() = user_id);

create trigger update_application_documents_updated_at
    before update on public.application_documents
    for each row execute procedure public.update_updated_at_column();
