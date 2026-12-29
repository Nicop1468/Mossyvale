-- Mossyvale : accès en lecture seule pour la sauvegarde de chaque nuit (dépôt privé mossyvale-sauvegardes).
-- Le mot de passe se règle à part, jamais dans ce fichier : alter role sauvegarde password '…';
create role sauvegarde login bypassrls noinherit connection limit 3;
alter role sauvegarde set default_transaction_read_only = on;
alter role sauvegarde set statement_timeout = '5min';

-- Les comptes, sans les jetons de connexion temporaires. Personne d'autre ne peut lire ces deux vues.
create view mv_prive.copie_comptes as
 select id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, last_sign_in_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at, banned_until, deleted_at, is_sso_user, is_anonymous from auth.users;
create view mv_prive.copie_identites as
 select id, provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at from auth.identities;

grant usage on schema public, mv_social, mv_prive to sauvegarde;
grant select on all tables in schema public, mv_social, mv_prive to sauvegarde;
alter default privileges in schema public grant select on tables to sauvegarde;
alter default privileges in schema mv_social grant select on tables to sauvegarde;
alter default privileges in schema mv_prive grant select on tables to sauvegarde;
