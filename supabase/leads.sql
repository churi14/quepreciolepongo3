-- Correr una vez en Supabase > SQL Editor.
create table if not exists public.leads (
  id bigint generated always as identity primary key,
  nombre text not null,
  email text not null,
  creado_en timestamptz not null default now()
);

-- La clave anónima solo puede insertar; nadie puede leer los contactos desde la web.
alter table public.leads enable row level security;

drop policy if exists "leads: solo insertar" on public.leads;
create policy "leads: solo insertar" on public.leads
  for insert to anon with check (true);

grant insert on public.leads to anon;
