-- Keahlian (skill bar + Technology Focus) & heading section yang dikelola dari admin.
-- Policy tulis admin-only memakai public.is_admin() (lihat 20261206000000_admin_only_writes.sql).
-- `order` reserved word SQL, kolomnya `sort_order`.

create table if not exists public.skills (
  id          text primary key,
  name        text not null,
  skills      text[] not null default '{}',
  bar_value   int  not null default 0 check (bar_value between 0 and 100),
  color       text not null default '#5E6D8E',
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.skills enable row level security;
drop policy if exists "skills_public_read" on public.skills;
drop policy if exists "skills_admin_write" on public.skills;
create policy "skills_public_read" on public.skills for select using (true);
create policy "skills_admin_write" on public.skills
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.skills (id, name, skills, bar_value, color, sort_order) values
  ('frontend-development', 'Frontend Development',
   array['HTML5','CSS3','JavaScript (ES6+)','TypeScript','React','Next.js','Tailwind CSS','Framer Motion'], 80, '#5E6D8E', 1),
  ('backend-development', 'Backend Development',
   array['PHP','Laravel','Node.js','Express.js','RESTful API','GraphQL','Authentication & Authorization'], 70, '#7886A8', 2),
  ('mobile-development', 'Mobile Development',
   array['Flutter','Dart','React Native','Expo','Firebase','Supabase','Platform Channels'], 70, '#9AA5BE', 3),
  ('database-tools', 'Database & Tools',
   array['PostgreSQL','MySQL','Firebase Firestore','Supabase','Git','GitHub','Docker','CI/CD','Vercel','Linux'], 100, '#C3CAD9', 4)
on conflict (id) do nothing;

create table if not exists public.site_headings (
  key     text primary key,
  heading text not null
);

alter table public.site_headings enable row level security;
drop policy if exists "site_headings_public_read" on public.site_headings;
drop policy if exists "site_headings_admin_write" on public.site_headings;
create policy "site_headings_public_read" on public.site_headings for select using (true);
create policy "site_headings_admin_write" on public.site_headings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.site_headings (key, heading) values
  ('selected_works', 'Some things I''ve built.')
on conflict (key) do nothing;
