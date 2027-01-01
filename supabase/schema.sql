-- FamilyFlow V1 schema. Run in Supabase SQL Editor after creating your project.
create extension if not exists pgcrypto;

create table public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Notre famille',
  created_at timestamptz not null default now()
);

create table public.family_members (
  family_id uuid not null references public.families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('parent')),
  created_at timestamptz not null default now(),
  primary key (family_id, user_id),
  unique (user_id)
);

create table public.children (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  nickname text not null,
  birth_date date,
  notes text,
  created_at timestamptz not null default now()
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  title text not null,
  category text not null default 'maison',
  assigned_to uuid references auth.users(id) on delete set null,
  due_at timestamptz,
  completed_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  category text not null default 'famille',
  notes text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.meals (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  meal_date date not null,
  meal_type text not null default 'diner',
  title text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  label text not null,
  quantity text,
  estimated_price numeric(8,2),
  is_purchased boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.routines (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  title text not null,
  period text not null check (period in ('matin','soir','hebdomadaire')),
  steps jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable row-level security on every family-owned table.
alter table public.families enable row level security;
alter table public.family_members enable row level security;
alter table public.children enable row level security;
alter table public.tasks enable row level security;
alter table public.events enable row level security;
alter table public.meals enable row level security;
alter table public.shopping_items enable row level security;
alter table public.routines enable row level security;

-- A user can only read the family to which they belong.
create policy "members can read own family" on public.families
for select using (
  exists (select 1 from public.family_members m
          where m.family_id = families.id and m.user_id = auth.uid())
);

create policy "members can read family membership" on public.family_members
for select using (
  exists (select 1 from public.family_members m
          where m.family_id = family_members.family_id and m.user_id = auth.uid())
);

-- Shared family data: only authenticated members of the same family can access it.
do $$
declare t text;
begin
  foreach t in array array['children','tasks','events','meals','shopping_items','routines'] loop
    execute format(
      'create policy %I on public.%I for all using
       (exists (select 1 from public.family_members m where m.family_id = %I.family_id and m.user_id = auth.uid()))
       with check
       (exists (select 1 from public.family_members m where m.family_id = %I.family_id and m.user_id = auth.uid()))',
      'family members manage ' || t, t, t, t
    );
  end loop;
end $$;

-- IMPORTANT: create the first family and link the two parent user IDs
-- using the Supabase SQL editor as project owner, after both parents sign up.
-- Do not expose a service-role key in the browser or commit it to source control.
