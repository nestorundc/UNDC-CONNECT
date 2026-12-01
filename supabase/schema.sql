-- UNDC Connect / CañeteCampus - Supabase Schema
-- Ejecutar en Supabase SQL Editor. Revisar y adaptar antes de producción.

create extension if not exists pgcrypto;

-- =========================
-- ENUMS
-- =========================
do $$ begin
  create type public.sede_id as enum ('san-luis','san-vicente','hualcara','imperial');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.school_id as enum ('ingenieria-sistemas','administracion','contabilidad','agronomia','turismo-hoteleria');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.reaction_type as enum ('like','love','util','crack');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.post_type as enum ('post','encuesta','apunte','evento');
exception when duplicate_object then null; end $$;

-- =========================
-- PROFILES
-- =========================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  nombre text,
  username text unique,
  codigo_universitario text,
  escuela_profesional public.school_id,
  ciclo text,
  turno text default 'mañana' check (turno in ('mañana','tarde','noche')),
  sede_principal public.sede_id,
  bio text,
  avatar_url text,
  cover_url text,
  verificado boolean default false,
  rol text default 'estudiante' check (rol in ('estudiante','docente','delegado','admin')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Migración para bases de datos ya creadas: agrega el turno si no existe.
alter table public.profiles add column if not exists turno text default 'mañana';
do $$ begin
  alter table public.profiles add constraint profiles_turno_check check (turno in ('mañana','tarde','noche'));
exception when duplicate_object then null; end $$;

-- =========================
-- SOCIAL CORE
-- =========================
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  sede public.sede_id,
  escuela public.school_id,
  tipo public.post_type default 'post',
  images text[] default '{}',
  attachment jsonb,
  poll jsonb,
  tags text[] default '{}',
  visibility text default 'campus' check (visibility in ('campus','sede','escuela')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.post_reactions (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reaction public.reaction_type not null,
  created_at timestamptz default now(),
  unique(post_id, user_id)
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  parent_id uuid references public.comments(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  sede public.sede_id not null,
  image_url text not null,
  caption text,
  expires_at timestamptz not null default (now() + interval '24 hours'),
  created_at timestamptz default now()
);

-- =========================
-- CARPOOL
-- =========================
create table if not exists public.carpool_rides (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null references public.profiles(id) on delete cascade,
  origen text not null,
  destino text not null,
  salida timestamptz not null,
  asientos_total int not null check (asientos_total > 0),
  asientos_disponibles int not null check (asientos_disponibles >= 0),
  punto_encuentro text not null,
  coords jsonb,
  destino_coords jsonb,
  precio numeric(10,2) default 0,
  notas text,
  estado text default 'abierto' check (estado in ('abierto','lleno','en-ruta','cancelado','completado')),
  created_at timestamptz default now()
);

create table if not exists public.carpool_passengers (
  id uuid primary key default gen_random_uuid(),
  ride_id uuid not null references public.carpool_rides(id) on delete cascade,
  passenger_id uuid not null references public.profiles(id) on delete cascade,
  status text default 'pendiente' check (status in ('pendiente','confirmado','rechazado','cancelado')),
  created_at timestamptz default now(),
  unique(ride_id, passenger_id)
);

-- =========================
-- MARKETPLACE / GROUPS / MESSAGING
-- =========================
create table if not exists public.marketplace_items (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  price numeric(10,2) not null default 0,
  currency text default 'PEN',
  category text not null,
  sede public.sede_id,
  image_url text,
  status text default 'disponible' check (status in ('disponible','reservado','vendido')),
  created_at timestamptz default now()
);

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  escuela public.school_id,
  sede public.sede_id,
  tipo text default 'estudio',
  cover_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

create table if not exists public.group_members (
  group_id uuid references public.groups(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  role text default 'miembro' check (role in ('miembro','moderador','admin')),
  joined_at timestamptz default now(),
  primary key (group_id, user_id)
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  title text,
  is_group boolean default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.conversation_members (
  conversation_id uuid references public.conversations(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  joined_at timestamptz default now(),
  primary key (conversation_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  type text not null,
  entity_type text,
  entity_id uuid,
  payload jsonb default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz default now()
);

-- =========================
-- INDEXES
-- =========================
create index if not exists idx_posts_created_at on public.posts(created_at desc);
create index if not exists idx_posts_sede on public.posts(sede);
create index if not exists idx_posts_escuela on public.posts(escuela);
create index if not exists idx_messages_conversation_created on public.messages(conversation_id, created_at desc);
create index if not exists idx_notifications_user_created on public.notifications(user_id, created_at desc);
create index if not exists idx_carpool_salida on public.carpool_rides(salida);

-- =========================
-- UPDATED_AT HELPER
-- =========================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists trg_posts_updated_at on public.posts;
create trigger trg_posts_updated_at before update on public.posts for each row execute function public.set_updated_at();

-- =========================
-- AUTH DOMAIN VALIDATION
-- =========================
-- Función Trigger que bloquea registros que no sean @undc.edu.pe
CREATE OR REPLACE FUNCTION public.validate_undc_email()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.email NOT LIKE '%@undc.edu.pe' THEN
    RAISE EXCEPTION 'Acceso denegado: Solo se permiten correos institucionales @undc.edu.pe';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS ensure_undc_email ON auth.users;
CREATE TRIGGER ensure_undc_email
  BEFORE INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.validate_undc_email();

-- Crea perfil automáticamente al registrarse por Google OAuth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, nombre, avatar_url, username)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)),
    new.raw_user_meta_data->>'avatar_url',
    lower(regexp_replace(split_part(new.email,'@',1), '[^a-zA-Z0-9]', '.', 'g'))
  )
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =========================
-- RLS
-- =========================
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.post_reactions enable row level security;
alter table public.comments enable row level security;
alter table public.stories enable row level security;
alter table public.carpool_rides enable row level security;
alter table public.carpool_passengers enable row level security;
alter table public.marketplace_items enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;

-- Profiles
drop policy if exists "profiles readable by authenticated" on public.profiles;
create policy "profiles readable by authenticated" on public.profiles for select to authenticated using (true);
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Posts
drop policy if exists "posts readable by authenticated" on public.posts;
create policy "posts readable by authenticated" on public.posts for select to authenticated using (true);
drop policy if exists "posts insert own" on public.posts;
create policy "posts insert own" on public.posts for insert to authenticated with check (auth.uid() = author_id);
drop policy if exists "posts update own" on public.posts;
create policy "posts update own" on public.posts for update to authenticated using (auth.uid() = author_id) with check (auth.uid() = author_id);
drop policy if exists "posts delete own" on public.posts;
create policy "posts delete own" on public.posts for delete to authenticated using (auth.uid() = author_id);

-- Reactions
drop policy if exists "reactions readable by authenticated" on public.post_reactions;
create policy "reactions readable by authenticated" on public.post_reactions for select to authenticated using (true);
drop policy if exists "reactions manage own" on public.post_reactions;
create policy "reactions manage own" on public.post_reactions for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Comments
drop policy if exists "comments readable by authenticated" on public.comments;
create policy "comments readable by authenticated" on public.comments for select to authenticated using (true);
drop policy if exists "comments insert own" on public.comments;
create policy "comments insert own" on public.comments for insert to authenticated with check (auth.uid() = author_id);
drop policy if exists "comments delete own" on public.comments;
create policy "comments delete own" on public.comments for delete to authenticated using (auth.uid() = author_id);

-- Stories
drop policy if exists "stories readable by authenticated" on public.stories;
create policy "stories readable by authenticated" on public.stories for select to authenticated using (expires_at > now());
drop policy if exists "stories insert own" on public.stories;
create policy "stories insert own" on public.stories for insert to authenticated with check (auth.uid() = author_id);

-- Carpool
drop policy if exists "carpool readable by authenticated" on public.carpool_rides;
create policy "carpool readable by authenticated" on public.carpool_rides for select to authenticated using (true);
drop policy if exists "carpool insert own" on public.carpool_rides;
create policy "carpool insert own" on public.carpool_rides for insert to authenticated with check (auth.uid() = driver_id);
drop policy if exists "carpool update own" on public.carpool_rides;
create policy "carpool update own" on public.carpool_rides for update to authenticated using (auth.uid() = driver_id) with check (auth.uid() = driver_id);
drop policy if exists "carpool passengers read own or driver" on public.carpool_passengers;
create policy "carpool passengers read own or driver" on public.carpool_passengers for select to authenticated
using (auth.uid() = passenger_id or exists (select 1 from public.carpool_rides r where r.id = ride_id and r.driver_id = auth.uid()));
drop policy if exists "carpool passengers insert own" on public.carpool_passengers;
create policy "carpool passengers insert own" on public.carpool_passengers for insert to authenticated with check (auth.uid() = passenger_id);

-- Marketplace
drop policy if exists "marketplace readable by authenticated" on public.marketplace_items;
create policy "marketplace readable by authenticated" on public.marketplace_items for select to authenticated using (true);
drop policy if exists "marketplace insert own" on public.marketplace_items;
create policy "marketplace insert own" on public.marketplace_items for insert to authenticated with check (auth.uid() = seller_id);
drop policy if exists "marketplace update own" on public.marketplace_items;
create policy "marketplace update own" on public.marketplace_items for update to authenticated using (auth.uid() = seller_id) with check (auth.uid() = seller_id);

-- Groups
drop policy if exists "groups readable by authenticated" on public.groups;
create policy "groups readable by authenticated" on public.groups for select to authenticated using (true);
drop policy if exists "groups insert authenticated" on public.groups;
create policy "groups insert authenticated" on public.groups for insert to authenticated with check (auth.uid() = created_by);
drop policy if exists "group members readable by authenticated" on public.group_members;
create policy "group members readable by authenticated" on public.group_members for select to authenticated using (true);
drop policy if exists "group members insert self" on public.group_members;
create policy "group members insert self" on public.group_members for insert to authenticated with check (auth.uid() = user_id);

-- Conversations/messages
drop policy if exists "conversation members see own" on public.conversation_members;
create policy "conversation members see own" on public.conversation_members for select to authenticated using (auth.uid() = user_id);
drop policy if exists "conversations see if member" on public.conversations;
create policy "conversations see if member" on public.conversations for select to authenticated
using (exists (select 1 from public.conversation_members cm where cm.conversation_id = id and cm.user_id = auth.uid()));
drop policy if exists "messages see if member" on public.messages;
create policy "messages see if member" on public.messages for select to authenticated
using (exists (select 1 from public.conversation_members cm where cm.conversation_id = conversation_id and cm.user_id = auth.uid()));
drop policy if exists "messages insert if member" on public.messages;
create policy "messages insert if member" on public.messages for insert to authenticated
with check (
  auth.uid() = sender_id and
  exists (select 1 from public.conversation_members cm where cm.conversation_id = conversation_id and cm.user_id = auth.uid())
);

-- Notifications
drop policy if exists "notifications own" on public.notifications;
create policy "notifications own" on public.notifications for select to authenticated using (auth.uid() = user_id);
drop policy if exists "notifications update own" on public.notifications;
create policy "notifications update own" on public.notifications for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =========================
-- SEED DATA (realista para MVP)
-- =========================
-- Nota: auth.users lo gestiona Supabase Auth. Para seed completo, crear usuarios vía Auth Admin.
-- Este seed asume que existen perfiles con estos UUIDs o se insertan después de crear usuarios.

insert into public.groups (name, description, escuela, sede, tipo, cover_url)
values
('Ingeniería de Sistemas UNDC', 'Proyectos, código, hackathons y apoyo entre ciclos.', 'ingenieria-sistemas', 'san-luis', 'estudio', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80'),
('Semillero de Investigación Agraria', 'Investigación aplicada al valle de Cañete y prácticas en Hualcará.', 'agronomia', 'hualcara', 'investigacion', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80'),
('Emprendedores UNDC', 'Negocios estudiantiles, turismo, contabilidad y administración.', null, null, 'cultural', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80'),
('Deportes Inter-sedes', 'Fútbol, vóley y bienestar universitario entre sedes.', null, 'imperial', 'deportivo', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80')
on conflict do nothing;

-- Seed de posts de ejemplo (requiere author_id existente; dejar como plantilla)
-- insert into public.posts (author_id, content, sede, escuela, tipo, tags) values
-- ('00000000-0000-0000-0000-000000000001','Bienvenidos a UNDC Connect. Conectemos San Luis, San Vicente, Hualcará e Imperial.','san-luis','ingenieria-sistemas','post',array['UNDC','InterSedes']);
