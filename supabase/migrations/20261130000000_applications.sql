-- Workshop applications for soft launch.
-- The public site can only INSERT. Nobody can read rows through the public key;
-- the organiser reads them in the Supabase dashboard.

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  grade text not null check (char_length(grade) <= 20),
  age smallint not null check (age between 8 and 25),
  contact_method text not null check (char_length(contact_method) <= 20),
  contact_handle text not null check (char_length(contact_handle) between 3 and 120),
  laptop text not null check (char_length(laptop) <= 40),
  ai_experience text not null check (char_length(ai_experience) <= 40),
  idea text not null default '' check (char_length(idea) <= 400),
  notes text not null default '' check (char_length(notes) <= 600),
  contacted boolean not null default false
);

alter table public.applications enable row level security;

-- anyone (the website) may add an application, but only with contacted = false
create policy "public can apply"
  on public.applications
  for insert
  to anon
  with check (contacted = false);

-- no select / update / delete policies: the public key can never read sign-ups.
revoke select, update, delete on public.applications from anon, authenticated;
grant insert on public.applications to anon;
