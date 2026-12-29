-- Mossyvale : tables de la base Supabase (copie de la structure, sans aucune donnée).
-- public    : ce que le jeu peut lire directement (sa propre partie).
-- mv_social : amis, lettres, visites, duels, échanges. Accessible seulement par les fonctions.
-- mv_prive  : tableau de bord du créateur, alertes et mesure anonyme. Accessible seulement par les fonctions.

create extension if not exists pg_net;

create schema mv_social;
create schema mv_prive;

-- ---------- Parties enregistrées ----------
create table public.mossyvale_saves (
  player uuid not null default auth.uid() primary key references auth.users(id) on delete cascade,
  revision integer not null check (revision > 0),
  save_id uuid not null,
  state jsonb not null constraint mossyvale_saves_state_check check (
    jsonb_typeof(state) = 'object'
    and state ? 'name' and jsonb_typeof(state->'name') = 'string' and (length(state->>'name') >= 1 and length(state->>'name') <= 32)
    and state ? 'team' and jsonb_typeof(state->'team') = 'array' and (jsonb_array_length(state->'team') >= 1 and jsonb_array_length(state->'team') <= 5)
    and octet_length(state::text) < 524288),
  saved_at timestamptz not null default now()
);

create table public.mossyvale_history (
  player uuid not null references auth.users(id) on delete cascade,
  revision integer not null,
  state jsonb not null,
  saved_at timestamptz not null default now(),
  primary key (player, revision)
);

-- ---------- Avis des joueurs ----------
create table public.mossyvale_avis (
  id bigint not null generated always as identity primary key,
  cree timestamptz not null default now(),
  joueur uuid references auth.users(id) on delete set null,
  genre text not null check (genre in ('bug','idee','avis')),
  note smallint check (note >= 1 and note <= 5),
  texte text not null check (char_length(texte) >= 3 and char_length(texte) <= 1000),
  contexte jsonb not null default '{}'::jsonb check (pg_column_size(contexte) < 2000)
);
create index mossyvale_avis_cree on public.mossyvale_avis (cree desc);
create index mossyvale_avis_joueur on public.mossyvale_avis (joueur);

-- ---------- Amis et lettres ----------
create table mv_social.people (
  uid uuid not null primary key references auth.users(id) on delete cascade,
  code text not null default upper(left(replace(gen_random_uuid()::text, '-', ''), 12)) unique,
  next_invite timestamptz,
  next_chat timestamptz
);

create table mv_social.links (
  id bigint not null generated always as identity primary key,
  sender uuid not null references mv_social.people(uid) on delete cascade,
  recipient uuid not null references mv_social.people(uid) on delete cascade,
  accepted boolean not null default false,
  constraint links_check check (sender <> recipient)
);
create unique index pair_mv on mv_social.links (least(sender, recipient), greatest(sender, recipient));
create index sent_mv on mv_social.links (sender);
create index received_mv on mv_social.links (recipient);

create table mv_social.letters (
  id bigint not null generated always as identity primary key,
  chat bigint not null references mv_social.links(id) on delete cascade,
  author uuid not null,
  message text not null,
  sent timestamptz default now()
);
create index recent_mv on mv_social.letters (chat, id desc);

-- ---------- Présence en direct ----------
create table mv_social.trail (
  uid uuid not null primary key references mv_social.people(uid) on delete cascade,
  x real not null,
  y real not null,
  z real not null,
  face real not null,
  touched timestamptz not null,
  activity text not null default 'free',
  buddy32 jsonb,
  gesture32 text,
  at32 timestamptz
);
create index trail_time on mv_social.trail (touched);

create table mv_social.sea82 (
  uid uuid not null primary key references mv_social.people(uid) on delete cascade,
  x real not null,
  z real not null,
  face real not null,
  sail boolean not null,
  touched timestamptz not null
);
create index sea82_latest on mv_social.sea82 (touched);

-- ---------- Visites, duels, échanges, équipes ----------
create table mv_social.visits33 (
  link bigint not null references mv_social.links(id) on delete cascade,
  host uuid not null references mv_social.people(uid) on delete cascade,
  until_at timestamptz not null,
  garden_until64 timestamptz,
  primary key (link, host)
);

create table mv_social.duels36 (
  link bigint not null primary key references mv_social.links(id) on delete cascade,
  host uuid not null references mv_social.people(uid) on delete cascade,
  token uuid not null default gen_random_uuid(),
  species integer[] not null,
  hp integer[] not null default '{43,43}',
  cooldown integer[] not null default '{0,0}',
  step integer not null default -1,
  action integer default -1,
  winner integer default 0,
  expires timestamptz not null default (now() + interval '3 minutes')
);

create table mv_social.parcel64 (
  id uuid not null default gen_random_uuid() primary key,
  sender uuid not null references mv_social.people(uid) on delete cascade,
  recipient uuid not null references mv_social.people(uid) on delete cascade,
  pet jsonb,
  give text not null,
  want text,
  state text not null default 'open',
  made timestamptz not null default now()
);
create index parcel64_from on mv_social.parcel64 (sender);
create index parcel64_to on mv_social.parcel64 (recipient);

create table mv_social.camp64 (
  host uuid not null primary key references mv_social.people(uid) on delete cascade,
  members uuid[] not null,
  invites uuid[] not null default '{}',
  expires timestamptz not null,
  boss integer default 0,
  hp integer default 0,
  turn integer default 0,
  acted uuid[] default '{}',
  power integer default 0
);

-- ---------- Partie privée du créateur ----------
-- Les comptes qui ont le droit d'ouvrir le tableau de bord.
create table mv_prive.createurs (
  joueur uuid not null primary key references auth.users(id) on delete cascade
);

-- Réglages secrets : la ligne « canal » contient le nom secret du canal d'alertes ntfy.
create table mv_prive.reglages (
  cle text not null primary key,
  valeur text not null
);

create table mv_prive.alertes (
  id bigint not null generated always as identity primary key,
  envoyee timestamptz not null default now()
);

create table mv_prive.parcours (
  visiteur uuid not null primary key,
  debut timestamptz not null default now(),
  vu timestamptz not null default now(),
  faits integer not null default 1,
  minutes integer not null default 0,
  jours integer not null default 1,
  ancien boolean not null default false,
  source text not null default 'site',
  langue text not null default 'fr',
  charge integer,
  ips integer
);
create index parcours_debut on mv_prive.parcours (debut);
