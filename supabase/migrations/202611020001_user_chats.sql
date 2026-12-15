create table if not exists public.user_chats (
  user_id uuid not null references auth.users (id) on delete cascade,
  id text not null,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

alter table public.user_chats enable row level security;

create policy "Users can read their own chats"
  on public.user_chats for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can create their own chats"
  on public.user_chats for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own chats"
  on public.user_chats for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own chats"
  on public.user_chats for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create index if not exists user_chats_updated_at_idx
  on public.user_chats (user_id, updated_at desc);
