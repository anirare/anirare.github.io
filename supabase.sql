-- AniRare: run this once in Supabase → SQL Editor → New query → Run.

-- Top Players (infinite mode best distance), one row per player
create table if not exists public.leaderboard (
  id   uuid primary key default auth.uid() references auth.users on delete cascade,
  nick text    not null check (char_length(nick) between 2 and 16),
  best integer not null check (best between 0 and 1000000),
  at   bigint  not null
);
alter table public.leaderboard enable row level security;
create policy "anyone can read the board" on public.leaderboard
  for select using (true);
create policy "players add their own row" on public.leaderboard
  for insert to authenticated with check (id = auth.uid());
create policy "players update their own row" on public.leaderboard
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Suggestions & bugs: players can only send; only you read them (Table Editor → feedback)
create table if not exists public.feedback (
  id         bigint generated always as identity primary key,
  uid        uuid not null default auth.uid(),
  text       text not null check (char_length(text) between 1 and 800),
  lang       text check (char_length(lang) <= 5),
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
create policy "players send messages" on public.feedback
  for insert to authenticated with check (uid = auth.uid());

-- at most 10 messages per player per hour
create or replace function public.feedback_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.feedback
      where uid = new.uid and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'too many messages';
  end if;
  return new;
end $$;
drop trigger if exists feedback_limit on public.feedback;
create trigger feedback_limit before insert on public.feedback
  for each row execute function public.feedback_limit();
