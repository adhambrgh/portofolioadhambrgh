-- Konten singleton Hero & About yang dikelola dari /admin/hero dan /admin/about.
-- Satu baris per tabel (id = 1). Policy tulis admin-only memakai public.is_admin().

create table if not exists public.hero (
  id                 int primary key default 1 check (id = 1),
  heading            text not null,
  subheading         text not null,
  role_label         text not null default 'ROLE',
  role_value         text not null,
  base_label         text not null default 'BASE',
  base_value         text not null,
  status_label       text not null default 'STATUS',
  status_value       text not null,
  cta_primary_label  text not null,
  cta_primary_href   text not null,
  cta_secondary_label text not null,
  cta_secondary_href text not null,
  updated_at         timestamptz not null default now()
);

alter table public.hero enable row level security;
drop policy if exists "hero_public_read" on public.hero;
drop policy if exists "hero_admin_write" on public.hero;
create policy "hero_public_read" on public.hero for select using (true);
create policy "hero_admin_write" on public.hero
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.hero (id, heading, subheading, role_value, base_value, status_value,
  cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href)
values (1,
  'Building digital experiences with purpose.',
  'I''m a Full Stack Web & Flutter Developer who enjoys turning ideas into thoughtful, functional, and user-friendly digital products.',
  'Full Stack / Flutter', 'Indonesia', 'Open to work',
  'Explore My Work', '#selected-works', 'Get in Touch', '#contact')
on conflict (id) do nothing;

create table if not exists public.about (
  id           int primary key default 1 check (id = 1),
  heading      text not null,
  bio          text[] not null default '{}',
  interests    text[] not null default '{}',
  portrait_url text,
  updated_at   timestamptz not null default now()
);

alter table public.about enable row level security;
drop policy if exists "about_public_read" on public.about;
drop policy if exists "about_admin_write" on public.about;
create policy "about_public_read" on public.about for select using (true);
create policy "about_admin_write" on public.about
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.about (id, heading, bio, interests, portrait_url)
values (1,
  'A little about the person behind the code.',
  array[
    'I''m Adham, a Full Stack Web & Flutter Developer based in Indonesia. My journey in software development started with curiosity about how things work behind the screen, and it evolved into a passion for building digital products that solve real problems.',
    'I specialize in building web applications with React, Next.js, and Laravel, and mobile applications with Flutter and React Native. I believe in writing clean, maintainable code and creating intuitive user experiences that feel natural and purposeful.',
    'When I''m not coding, you''ll find me exploring new technologies, contributing to open source, or learning about software architecture and system design.'
  ],
  array[
    'Building accessible and performant web applications',
    'Crafting intuitive mobile experiences with Flutter',
    'Clean architecture and maintainable codebases',
    'Developer experience and tooling',
    'Open source contribution and community'
  ],
  '/images/about/portrait.png')
on conflict (id) do nothing;

-- Bucket publik untuk foto About.
insert into storage.buckets (id, name, public)
values ('about-images', 'about-images', true)
on conflict (id) do nothing;

drop policy if exists "about_images_public_read" on storage.objects;
drop policy if exists "about_images_admin_insert" on storage.objects;
drop policy if exists "about_images_admin_update" on storage.objects;
drop policy if exists "about_images_admin_delete" on storage.objects;

create policy "about_images_public_read" on storage.objects
  for select using (bucket_id = 'about-images');
create policy "about_images_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'about-images' and public.is_admin());
create policy "about_images_admin_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'about-images' and public.is_admin())
  with check (bucket_id = 'about-images' and public.is_admin());
create policy "about_images_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'about-images' and public.is_admin());
