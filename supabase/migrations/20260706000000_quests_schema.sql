-- ARISE quests storage — single source of truth for Daily & Long-Term quests.
create table if not exists public.quests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('daily', 'long-term')),
  name text not null,
  category text not null,
  completed boolean not null default false,
  start_time text,
  end_time text,
  start_date date,
  end_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint quests_daily_fields check (
    type <> 'daily' or (start_time is not null and end_time is not null)
  ),
  constraint quests_long_term_fields check (
    type <> 'long-term' or (start_date is not null and end_date is not null)
  )
);

create index if not exists quests_user_id_idx on public.quests(user_id);

-- Reuses the set_updated_at() trigger function created by the onboarding migration.
drop trigger if exists set_quests_updated_at on public.quests;
create trigger set_quests_updated_at
before update on public.quests
for each row
execute function public.set_updated_at();

alter table public.quests enable row level security;

drop policy if exists "Authenticated users can read their quests" on public.quests;
create policy "Authenticated users can read their quests"
on public.quests
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Authenticated users can create their quests" on public.quests;
create policy "Authenticated users can create their quests"
on public.quests
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Authenticated users can update their quests" on public.quests;
create policy "Authenticated users can update their quests"
on public.quests
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Authenticated users can delete their quests" on public.quests;
create policy "Authenticated users can delete their quests"
on public.quests
for delete
to authenticated
using (auth.uid() = user_id);

-- Enable Realtime change notifications for live sync between Dashboard + Quests page.
alter publication supabase_realtime add table public.quests;
