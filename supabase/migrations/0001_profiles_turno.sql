-- Migración: agrega el campo "turno" al perfil.
-- Ejecutar en Supabase SQL Editor si tu tabla public.profiles ya existía.

alter table public.profiles add column if not exists turno text default 'mañana';

do $$ begin
  alter table public.profiles add constraint profiles_turno_check check (turno in ('mañana','tarde','noche'));
exception when duplicate_object then null; end $$;

-- Asegura que los perfiles existentes tengan un turno válido.
update public.profiles set turno = 'mañana' where turno is null;
