create table public.reviews (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 60),
  service text check (char_length(service) <= 60),
  rating int not null check (rating between 1 and 5),
  text text not null check (char_length(text) between 20 and 600),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;
create policy "Public can read approved reviews" on public.reviews for select to anon using (approved = true);
create policy "Public can submit pending reviews" on public.reviews for insert to anon with check (approved = false);
