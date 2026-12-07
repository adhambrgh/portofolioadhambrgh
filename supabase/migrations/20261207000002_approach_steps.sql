-- Langkah "How I build digital products." yang dikelola dari /admin/approach.
-- `order` reserved word SQL, kolomnya `sort_order`. Policy tulis admin-only
-- memakai public.is_admin() (lihat 20261206000000_admin_only_writes.sql).
-- Nomor 01/02/... dihitung di UI dari urutan, tidak disimpan.

create table if not exists public.approach_steps (
  id          text primary key,
  icon        text not null default 'search',
  title       text not null,
  description text not null,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.approach_steps enable row level security;

drop policy if exists "approach_steps_public_read" on public.approach_steps;
drop policy if exists "approach_steps_admin_write" on public.approach_steps;

create policy "approach_steps_public_read" on public.approach_steps
  for select using (true);

create policy "approach_steps_admin_write" on public.approach_steps
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

insert into public.approach_steps (id, icon, title, description, sort_order) values
  ('discover', 'search', 'Discover', 'Understand goals, constraints, and the real problem.', 1),
  ('design',   'design', 'Design',   'Shape architecture and UX that stay usable.', 2),
  ('develop',  'code',   'Develop',  'Build clean, tested, and accessible code.', 3),
  ('launch',   'launch', 'Launch',   'Ship, measure, then iterate on real feedback.', 4)
on conflict (id) do nothing;

insert into public.site_headings (key, heading) values
  ('approach', 'Cara saya membangun produk.')
on conflict (key) do nothing;
