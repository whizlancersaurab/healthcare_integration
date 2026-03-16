create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  interest text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  organization text,
  summary text,
  challenge text,
  solution text,
  outcome text,
  industry text,
  geography text,
  metrics jsonb not null default '[]'::jsonb,
  tags text[] not null default '{}',
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

alter table public.case_studies enable row level security;

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  quote text not null,
  author text not null,
  role text,
  organization text,
  highlight text,
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text,
  category text,
  href text not null,
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

alter table public.resources enable row level security;

drop policy if exists "public_can_insert_contact_submissions" on public.contact_submissions;
create policy "public_can_insert_contact_submissions"
on public.contact_submissions
for insert
to anon, authenticated
with check (true);

drop policy if exists "public_can_read_case_studies" on public.case_studies;
create policy "public_can_read_case_studies"
on public.case_studies
for select
to anon, authenticated
using (true);

drop policy if exists "public_can_read_testimonials" on public.testimonials;
create policy "public_can_read_testimonials"
on public.testimonials
for select
to anon, authenticated
using (true);

drop policy if exists "public_can_read_resources" on public.resources;
create policy "public_can_read_resources"
on public.resources
for select
to anon, authenticated
using (true);
