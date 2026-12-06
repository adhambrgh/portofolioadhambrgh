-- Kunci tulis ke akun admin tertentu.
-- Sebelumnya policy `to authenticated` membuka insert/update/delete untuk SEMUA
-- user yang login, dan signup publik aktif — siapa pun bisa mendaftar lalu
-- mengubah data lewat REST API tanpa lewat UI admin.
--
-- Ganti `baarighadham0@gmail.com` bila email admin berubah (samakan dengan
-- ADMIN_EMAILS di .env.local).

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() ->> 'email', '') in ('baarighadham0@gmail.com');
$$;

-- projects
drop policy if exists "projects_admin_insert" on public.projects;
drop policy if exists "projects_admin_update" on public.projects;
drop policy if exists "projects_admin_delete" on public.projects;
drop policy if exists "projects_admin_write" on public.projects;

create policy "projects_admin_write" on public.projects
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- categories
drop policy if exists "categories_admin_insert" on public.categories;
drop policy if exists "categories_admin_update" on public.categories;
drop policy if exists "categories_admin_delete" on public.categories;
drop policy if exists "categories_admin_write" on public.categories;

create policy "categories_admin_write" on public.categories
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- storage.objects untuk bucket project-images
drop policy if exists "project_images_admin_insert" on storage.objects;
drop policy if exists "project_images_admin_update" on storage.objects;
drop policy if exists "project_images_admin_delete" on storage.objects;

create policy "project_images_admin_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'project-images' and public.is_admin());

create policy "project_images_admin_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'project-images' and public.is_admin())
  with check (bucket_id = 'project-images' and public.is_admin());

create policy "project_images_admin_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'project-images' and public.is_admin());
