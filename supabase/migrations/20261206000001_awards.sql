-- Penghargaan yang dikelola dari /admin/awards.
-- `order` reserved word SQL, kolomnya `sort_order`. Policy tulis admin-only
-- memakai public.is_admin() (lihat migrasi 20261206000000_admin_only_writes.sql).

create table if not exists public.awards (
  id          text primary key,
  title       text not null,
  issuer      text not null,
  year        int  not null,
  description text,
  image_url   text,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.awards enable row level security;

drop policy if exists "awards_public_read" on public.awards;
drop policy if exists "awards_admin_write" on public.awards;

create policy "awards_public_read" on public.awards
  for select using (true);

create policy "awards_admin_write" on public.awards
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Bucket publik untuk gambar/badge penghargaan.
insert into storage.buckets (id, name, public)
values ('award-images', 'award-images', true)
on conflict (id) do nothing;

drop policy if exists "award_images_public_read" on storage.objects;
drop policy if exists "award_images_admin_insert" on storage.objects;
drop policy if exists "award_images_admin_update" on storage.objects;
drop policy if exists "award_images_admin_delete" on storage.objects;

create policy "award_images_public_read" on storage.objects
  for select using (bucket_id = 'award-images');

create policy "award_images_admin_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'award-images' and public.is_admin());

create policy "award_images_admin_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'award-images' and public.is_admin())
  with check (bucket_id = 'award-images' and public.is_admin());

create policy "award_images_admin_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'award-images' and public.is_admin());
