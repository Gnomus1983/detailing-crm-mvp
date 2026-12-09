alter table public.companies
  add column if not exists city text,
  add column if not exists description text;
