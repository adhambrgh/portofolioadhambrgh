-- Kolom views = jumlah klik link Code/Live pada kartu proyek.
-- Proxy kunjungan; bukan pageview.

alter table public.projects add column if not exists views int not null default 0;

-- security definer: pengunjung anon boleh menambah views tanpa policy update untuk anon.
-- Pola sama dengan increment_likes pada tabel comments.
create or replace function public.increment_project_views(pid text)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count int;
begin
  update public.projects
     set views = views + 1
   where id = pid
   returning views into new_count;
  return coalesce(new_count, 0);
end;
$$;
