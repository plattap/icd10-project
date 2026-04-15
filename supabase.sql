create table if not exists public.issue_reports (
  id bigint generated always as identity primary key,
  name text not null,
  contact text not null,
  chapter text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.issue_reports enable row level security;

create policy "Allow read with service role"
on public.issue_reports
for select
using (true);

create policy "Allow insert with service role"
on public.issue_reports
for insert
with check (true);
