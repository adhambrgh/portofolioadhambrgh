-- Konten section Contact yang dikelola dari /admin/contact.
-- `contact` singleton (id = 1) untuk teks; `contact_links` untuk daftar kontak.
-- `order` reserved word SQL, kolomnya `sort_order`. Policy tulis admin-only
-- memakai public.is_admin() (lihat 20261206000000_admin_only_writes.sql).

create table if not exists public.contact (
  id            int primary key default 1 check (id = 1),
  heading       text not null,
  subheading    text not null,
  cta_label     text not null,
  cta_href      text not null,
  response_note text not null,
  updated_at    timestamptz not null default now()
);

alter table public.contact enable row level security;
drop policy if exists "contact_public_read" on public.contact;
drop policy if exists "contact_admin_write" on public.contact;
create policy "contact_public_read" on public.contact for select using (true);
create policy "contact_admin_write" on public.contact
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.contact (id, heading, subheading, cta_label, cta_href, response_note)
values (1,
  'Have something in mind? Let''s create it.',
  'I''m open to freelance work, collaborations, and conversations about building thoughtful digital products.',
  'Start a conversation', '#comments', 'I typically respond within 24–48 hours.')
on conflict (id) do nothing;

create table if not exists public.contact_links (
  id          text primary key,
  icon        text not null default 'globe',
  label       text not null,
  href        text not null,
  description text not null,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.contact_links enable row level security;
drop policy if exists "contact_links_public_read" on public.contact_links;
drop policy if exists "contact_links_admin_write" on public.contact_links;
create policy "contact_links_public_read" on public.contact_links for select using (true);
create policy "contact_links_admin_write" on public.contact_links
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.contact_links (id, icon, label, href, description, sort_order) values
  ('email',     'email',     'Email',     'mailto:adham.baarigh@example.com', 'Best for project inquiries', 1),
  ('github',    'github',    'GitHub',    'https://github.com/adhambrgh',     'View my code and contributions', 2),
  ('instagram', 'instagram', 'Instagram', 'https://instagram.com/adhambrgh',  'Behind the scenes & updates', 3)
on conflict (id) do nothing;
