-- Tabel kategori proyek (kelola dari /admin/categories).
-- `slug` dipakai sebagai foreign key di tabel projects.

create table if not exists public.categories (
  slug        text primary key,                 -- 'web', 'mobile', 'fullstack', 'experiment'
  name        text not null,                    -- 'Web', 'Mobile', 'Full Stack', 'Experiment'
  description text,
  color       text not null default '#7886A8',  -- hex untuk badge/indikator
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.categories enable row level security;

-- `drop policy if exists` supaya migrasi aman dijalankan ulang.
drop policy if exists "categories_public_read" on public.categories;
drop policy if exists "categories_admin_insert" on public.categories;
drop policy if exists "categories_admin_update" on public.categories;
drop policy if exists "categories_admin_delete" on public.categories;

create policy "categories_public_read" on public.categories
  for select using (true);

create policy "categories_admin_insert" on public.categories
  for insert to authenticated with check (true);

create policy "categories_admin_update" on public.categories
  for update to authenticated using (true) with check (true);

create policy "categories_admin_delete" on public.categories
  for delete to authenticated using (true);

-- Seed 4 kategori default.
insert into public.categories (slug, name, description, color, sort_order)
values
  ('web', 'Web', 'Aplikasi web dan website', '#7886A8', 1),
  ('mobile', 'Mobile', 'Aplikasi mobile (Flutter, React Native)', '#27AE60', 2),
  ('fullstack', 'Full Stack', 'Aplikasi full stack (frontend + backend)', '#F39C12', 3),
  ('experiment', 'Experiment', 'Eksperimen teknis dan latihan', '#E74C3C', 4)
on conflict (slug) do nothing;

-- Tambah FK di tabel projects -> categories.
-- Dijalankan setelah categories exist; hapus check constraint lama.
alter table public.projects
  drop constraint if exists projects_category_check;

alter table public.projects
  drop constraint if exists projects_category_fkey;

alter table public.projects
  add constraint projects_category_fkey
  foreign key (category) references public.categories(slug)
  on update cascade on delete restrict;
