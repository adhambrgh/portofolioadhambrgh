-- Tabel proyek untuk portfolio, dikelola dari /admin/content.
-- `order` adalah reserved word SQL, jadi kolomnya bernama `sort_order`.

create table if not exists public.projects (
  id          text primary key,
  name        text not null,
  description text not null,
  category    text not null check (category in ('web', 'mobile', 'fullstack', 'experiment')),
  tech_stack  text[] not null default '{}',
  repo_url    text not null,
  live_url    text,
  image       text,
  featured    boolean not null default false,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.projects enable row level security;

-- `drop policy if exists` supaya migrasi ini aman dijalankan ulang.
drop policy if exists "projects_public_read" on public.projects;
drop policy if exists "projects_admin_insert" on public.projects;
drop policy if exists "projects_admin_update" on public.projects;
drop policy if exists "projects_admin_delete" on public.projects;

-- Situs publik hanya butuh baca.
create policy "projects_public_read" on public.projects
  for select using (true);

-- Admin yang login (role `authenticated`) boleh menulis. Sama dengan tabel comments.
create policy "projects_admin_insert" on public.projects
  for insert to authenticated with check (true);

create policy "projects_admin_update" on public.projects
  for update to authenticated using (true) with check (true);

create policy "projects_admin_delete" on public.projects
  for delete to authenticated using (true);

-- Seed 13 proyek dari src/data/projects.ts.
-- Path gambar dikoreksi dari .png ke .svg yang benar-benar ada di public/images/projects/.
insert into public.projects
  (id, name, description, category, tech_stack, repo_url, image, featured, sort_order)
values
  ('jurnal-jatim-carnival', 'Jurnal Jatim Carnival',
   'Aplikasi informasi event dan budaya Jawa Timur yang menyediakan jadwal, lokasi, dan detail acara budaya serta festival di seluruh Jawa Timur.',
   'mobile', array['Flutter', 'Dart', 'Firebase', 'Firestore', 'Firebase Auth'],
   'https://github.com/adhambrgh/jurnal-Jatim-Carnival', '/images/projects/jurnal-jatim.svg', true, 1),

  ('ungkepan-sn', 'Ungkepan SN Online Shop',
   'Website toko online untuk produk ungkepan dengan sistem manajemen produk, keranjang belanja, checkout, dan integrasi pembayaran.',
   'web', array['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS'],
   'https://github.com/adhambrgh/ungkepan-sn', '/images/projects/ungkepan-sn.svg', true, 2),

  ('sanjaya', 'SANJAYA',
   'Aplikasi inventaris dan manajemen penjualan dengan fitur pelacakan stok, laporan penjualan, manajemen pelanggan, dan dashboard analitik.',
   'fullstack', array['React Native', 'TypeScript', 'Expo', 'Supabase', 'PostgreSQL'],
   'https://github.com/zahralaptopasus/sanjaya_app', '/images/projects/sanjaya.svg', true, 3),

  ('foodrink', 'Foodrink',
   'Eksperimen aplikasi pemesanan makanan dan minuman dengan antarmuka katalog produk.',
   'web', array['JavaScript', 'HTML', 'CSS'],
   'https://github.com/adhambrgh/foodrink', '/images/projects/foodrink.svg', false, 4),

  ('yukitonayla', 'Yukitonayla',
   'Eksperimen antarmuka web dengan pendekatan komponen sederhana.',
   'web', array['JavaScript', 'React'],
   'https://github.com/adhambrgh/yukitonayla', '/images/projects/yukitonayla.svg', false, 5),

  ('portfolio-website', 'Portfolio Website',
   'Situs portofolio pribadi yang menjadi dasar dari versi website yang sedang kamu lihat sekarang.',
   'web', array['Next.js', 'TypeScript', 'Tailwind CSS'],
   'https://github.com/adhambrgh/portofolioadhambrgh', '/images/projects/portfolio.svg', false, 6),

  ('birthday-surprise', 'Birthday Surprise',
   'Halaman web bertema perayaan, dibuat sebagai eksperimen animasi dan interaksi.',
   'web', array['JavaScript', 'CSS'],
   'https://github.com/adhambrgh/birthday-surprise', '/images/projects/birthday-surprise.svg', false, 7),

  ('birthday-anin', 'Birthday Anin',
   'Halaman perayaan digital dengan animasi ringan dan tata letak satu halaman.',
   'web', array['JavaScript', 'CSS'],
   'https://github.com/adhambrgh/birthday-anin', '/images/projects/birthday-anin.svg', false, 8),

  ('routing-nextjs', 'Routing Next.js',
   'Eksperimen routing pada Next.js, mencakup rute dinamis dan navigasi antar halaman.',
   'web', array['Next.js', 'React', 'TypeScript'],
   'https://github.com/adhambrgh/routing_nextjs', '/images/projects/routing-nextjs.svg', false, 9),

  ('prisma-auth', 'Prisma Auth',
   'Eksperimen autentikasi menggunakan Prisma sebagai lapisan data.',
   'web', array['Prisma', 'Node.js', 'TypeScript'],
   'https://github.com/adhambrgh/prismaauth', '/images/projects/prisma-auth.svg', false, 10),

  ('tes-sevima', 'Tes Sevima',
   'Eksperimen teknis, dikerjakan sebagai latihan soal dan eksplorasi implementasi.',
   'experiment', array['PHP', 'JavaScript'],
   'https://github.com/adhambrgh/tes_sevima', '/images/projects/tes-sevima.svg', false, 11),

  ('for-tataang', 'For Tataang',
   'Eksperimen kecil, dibuat sebagai latihan antarmuka dan interaksi.',
   'experiment', array['JavaScript', 'CSS'],
   'https://github.com/adhambrgh/for-tataang', '/images/projects/for-tataang.svg', false, 12),

  ('effortball-account-sales', 'Effortball Account Sales',
   'Eksperimen halaman penjualan akun dengan formulir pemesanan sederhana.',
   'experiment', array['PHP', 'MySQL'],
   'https://github.com/adhambrgh/buat_jualan_akun_effortball', '/images/projects/effortball.svg', false, 13)
on conflict (id) do nothing;
