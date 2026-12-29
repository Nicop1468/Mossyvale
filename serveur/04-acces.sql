-- Mossyvale : qui a le droit de faire quoi, et déclencheurs.
-- anon = visiteur sans compte ; authenticated = joueur connecté ; service_role = clé d'administration, jamais dans le jeu.

-- ---------- Schémas ----------
-- mv_prive n'est ouvert à personne : on n'y arrive que par public.mossyvale_tableau et public.mossyvale_pas.
revoke all on schema mv_prive, mv_social from public, anon, authenticated;
grant usage on schema mv_social to authenticated;

-- Tout ce qui sera créé plus tard dans public est fermé d'office : il faut ouvrir chaque droit exprès.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke all on functions from anon, authenticated;
alter default privileges revoke execute on functions from public;

-- ---------- Tables ----------
-- Supabase donne d'office tous les droits sur les tables de public : on les retire avant de rendre le strict nécessaire.
revoke all on public.mossyvale_saves, public.mossyvale_history, public.mossyvale_avis from anon, authenticated;
grant select on public.mossyvale_saves, public.mossyvale_history to authenticated;
grant insert (revision, save_id, state), update (revision, save_id, state) on public.mossyvale_saves to authenticated;
revoke all on sequence public.mossyvale_avis_id_seq from anon, authenticated;

alter table public.mossyvale_saves enable row level security;
alter table public.mossyvale_history enable row level security;
alter table public.mossyvale_avis enable row level security;      -- aucune règle : personne ne lit les avis en direct
alter table mv_social.people enable row level security;
alter table mv_social.links enable row level security;
alter table mv_social.letters enable row level security;
alter table mv_social.trail enable row level security;
alter table mv_social.sea82 enable row level security;
alter table mv_social.visits33 enable row level security;
alter table mv_social.duels36 enable row level security;
alter table mv_social.parcel64 enable row level security;
alter table mv_social.camp64 enable row level security;
alter table mv_prive.createurs enable row level security;
alter table mv_prive.reglages enable row level security;
alter table mv_prive.alertes enable row level security;
alter table mv_prive.parcours enable row level security;

-- ---------- Chacun ne voit et ne modifie que sa partie ----------
create policy read_own on public.mossyvale_saves for select to authenticated using ((select auth.uid()) = player);
create policy insert_own on public.mossyvale_saves for insert to authenticated with check ((select auth.uid()) = player and revision = 1);
create policy write_own on public.mossyvale_saves for update to authenticated using ((select auth.uid()) = player) with check ((select auth.uid()) = player);
create policy read_own_history on public.mossyvale_history for select to authenticated using ((select auth.uid()) = player);

-- ---------- Fonctions ----------
revoke all on all functions in schema public, mv_social, mv_prive from public, anon, authenticated;

-- Sans compte : donner son avis et la mesure anonyme.
grant execute on function
  public.mossyvale_donner_avis(text, smallint, text, jsonb),
  public.mossyvale_pas(uuid, integer, integer, boolean, text, text, integer, integer)
  to anon, authenticated, service_role;

-- Joueurs connectés. mossyvale_tableau vérifie en plus que le compte est dans mv_prive.createurs.
grant execute on function
  public.mossyvale_tableau(boolean),
  public.tower_board(boolean),
  public.valley_club64(text, jsonb),
  public.valley_duel36(text, text, uuid, integer, integer),
  public.valley_home33(text, text),
  public.valley_live32(real, real, real, real, text, jsonb, text),
  public.valley_post(text, text, text),
  public.valley_presence(real, real, real, real, text),
  public.valley_sea82(real, real, real, boolean),
  public.valley_walk(real, real, real, real)
  to authenticated, service_role;
grant execute on function public.mossyvale_stamp() to service_role;

-- Nécessaires aux fonctions valley_* et tower_board, qui s'exécutent avec les droits du joueur.
grant execute on function
  mv_social.club64(text, jsonb),
  mv_social.duel36(text, text, uuid, integer, integer),
  mv_social.home33(text, text),
  mv_social.live32(real, real, real, real, text, jsonb, text),
  mv_social.mail(text, text, text),
  mv_social.presence(real, real, real, real, text),
  mv_social.sea_live82(real, real, real, boolean),
  mv_social.tower_board(boolean),
  mv_social.walk(real, real, real, real)
  to authenticated;

-- ---------- Déclencheurs ----------
create trigger stamp_save before insert or update on public.mossyvale_saves for each row execute function public.mossyvale_stamp();
create trigger keep_history90 after update on public.mossyvale_saves for each row execute function mv_social.keep_history90();
create trigger mossyvale_nouvelle_inscription after insert on auth.users for each row execute function mv_prive.nouvelle_inscription();
