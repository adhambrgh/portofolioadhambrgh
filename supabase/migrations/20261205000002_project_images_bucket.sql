-- Bucket publik untuk gambar proyek yang diupload dari admin.
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "project_images_public_read" on storage.objects;
drop policy if exists "project_images_admin_insert" on storage.objects;
drop policy if exists "project_images_admin_update" on storage.objects;
drop policy if exists "project_images_admin_delete" on storage.objects;

create policy "project_images_public_read" on storage.objects
  for select using (bucket_id = 'project-images');

create policy "project_images_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'project-images');

create policy "project_images_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'project-images');

create policy "project_images_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'project-images');
