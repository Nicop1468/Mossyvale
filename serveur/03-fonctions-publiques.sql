-- Mossyvale : fonctions que le jeu appelle (db.rpc). Les valley_* et tower_board passent la main à mv_social.

CREATE OR REPLACE FUNCTION public.mossyvale_donner_avis(p_genre text, p_note smallint, p_texte text, p_contexte jsonb DEFAULT '{}'::jsonb)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare moi uuid := (select auth.uid());
begin
  if moi is not null and (select count(*) from public.mossyvale_avis where joueur = moi and cree > now() - interval '1 hour') >= 5 then return 'trop'; end if;
  if moi is null and (select count(*) from public.mossyvale_avis where joueur is null and cree > now() - interval '1 hour') >= 120 then return 'trop'; end if;
  insert into public.mossyvale_avis (joueur, genre, note, texte, contexte)
  values (moi, p_genre, p_note, btrim(p_texte), coalesce(p_contexte, '{}'::jsonb));
  return 'ok';
end $function$;

CREATE OR REPLACE FUNCTION public.mossyvale_pas(p_visiteur uuid, p_faits integer, p_minutes integer DEFAULT 0, p_ancien boolean DEFAULT false, p_source text DEFAULT 'site'::text, p_langue text DEFAULT 'fr'::text, p_charge integer DEFAULT NULL::integer, p_ips integer DEFAULT NULL::integer)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare f int:=greatest(1,least(coalesce(p_faits,1),4095));
begin
 if p_visiteur is null then return; end if;
 update mv_prive.parcours set faits=faits|f, minutes=greatest(minutes,least(greatest(coalesce(p_minutes,0),0),least(100000,minutes+30))),
  jours=jours+case when (vu at time zone 'Europe/Paris')::date<(now() at time zone 'Europe/Paris')::date then 1 else 0 end,
  vu=now(), ancien=ancien or coalesce(p_ancien,false), charge=coalesce(nullif(charge,0),case when p_charge>0 then least(p_charge,600000) end), ips=coalesce(case when p_ips>0 then least(p_ips,500) end,nullif(ips,0)) where visiteur=p_visiteur;
 if found then return; end if;
 if (select count(*) from mv_prive.parcours where debut>now()-interval '1 hour')>=600 then return; end if;
 delete from mv_prive.parcours where vu<now()-interval '13 months';
 insert into mv_prive.parcours(visiteur,faits,ancien,source,langue,charge,ips) values(p_visiteur,f,coalesce(p_ancien,false),case when p_source='itch' then 'itch' else 'site' end,case when p_langue='en' then 'en' else 'fr' end,case when p_charge>0 then least(p_charge,600000) end,case when p_ips>0 then least(p_ips,500) end) on conflict do nothing;
end $function$;

CREATE OR REPLACE FUNCTION public.mossyvale_stamp()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare avant numeric; apres numeric; plafond numeric;
begin
 if tg_op = 'UPDATE' and new.revision <> old.revision+1 then raise exception 'revision mismatch'; end if;
 -- Un seul enregistrement couvre quelques secondes de jeu : un gain enorme est ramene a une valeur plausible.
 if jsonb_typeof(new.state->'money') = 'number' then
  apres := (new.state->>'money')::numeric;
  avant := case when tg_op = 'INSERT' then 1000000 when jsonb_typeof(old.state->'money') = 'number' then (old.state->>'money')::numeric else 0 end;
  plafond := least(1000000, greatest(avant, 0) + 20000);
  if apres > plafond then new.state := jsonb_set(new.state, '{money}', to_jsonb(plafond));
  elsif apres < 0 then new.state := jsonb_set(new.state, '{money}', '0'::jsonb);
  end if;
 elsif new.state ? 'money' then new.state := jsonb_set(new.state, '{money}', '0'::jsonb);
 end if;
 new.saved_at = now();
 return new;
end $function$;

CREATE OR REPLACE FUNCTION public.mossyvale_tableau(p_test boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if auth.uid() is null or not exists(select 1 from mv_prive.createurs where joueur=auth.uid()) then return null; end if;
 if p_test then perform mv_prive.prevenir('Essai Mossyvale','Les alertes marchent !'); end if;
 return jsonb_build_object(
  'canal',(select valeur from mv_prive.reglages where cle='canal'),
  'total',(select count(*) from auth.users),
  'jour',(select count(*) from auth.users where created_at>=date_trunc('day',now() at time zone 'Europe/Paris') at time zone 'Europe/Paris'),
  'semaine',(select count(*) from auth.users where created_at>now()-interval '7 days'),
  'actifs',(select count(*) from public.mossyvale_saves where saved_at>now()-interval '1 day'),
  'actifs7',(select count(*) from public.mossyvale_saves where saved_at>now()-interval '7 days'),
  'parcours',mv_prive.resume_parcours(),
  'inscrits',(select coalesce(jsonb_agg(x order by x.cree desc),'[]') from (select u.created_at cree,regexp_replace(u.email,'^(.)[^@]*','\1…') adresse,s.state->>'name' nom,case when jsonb_typeof(s.state->'clock')='number' then floor((s.state->>'clock')::numeric/1440)+1 else 1 end jour_jeu,s.saved_at vu from auth.users u left join public.mossyvale_saves s on s.player=u.id order by u.created_at desc limit 30) x),
  'avis',(select coalesce(jsonb_agg(x order by x.cree desc),'[]') from (select cree,genre,note,texte from public.mossyvale_avis order by cree desc limit 30) x));
end $function$;

CREATE OR REPLACE FUNCTION public.tower_board(week_in boolean)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$select mv_social.tower_board(week_in)$function$;

CREATE OR REPLACE FUNCTION public.valley_club64(op text, args jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$select mv_social.club64(op,args)$function$;

CREATE OR REPLACE FUNCTION public.valley_duel36(op text, code_in text, match_in uuid, step_in integer, move_in integer)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$select mv_social.duel36(op,code_in,match_in,step_in,move_in)$function$;

CREATE OR REPLACE FUNCTION public.valley_home33(op text, code_in text)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$select mv_social.home33(op,code_in)$function$;

CREATE OR REPLACE FUNCTION public.valley_live32(px real, py real, pz real, angle real, mode_in text, pet_in jsonb, gesture_in text)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$select mv_social.live32(px,py,pz,angle,mode_in,pet_in,gesture_in)$function$;

CREATE OR REPLACE FUNCTION public.valley_post(op text, code_in text DEFAULT ''::text, body text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$ select mv_social.mail(op,code_in,body) $function$;

CREATE OR REPLACE FUNCTION public.valley_presence(px real, py real, pz real, angle real, mode_in text)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$select mv_social.presence(px,py,pz,angle,mode_in)$function$;

CREATE OR REPLACE FUNCTION public.valley_sea82(px real, pz real, angle real, boat boolean)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$select mv_social.sea_live82(px,pz,angle,boat)$function$;

CREATE OR REPLACE FUNCTION public.valley_walk(px real, py real, pz real, angle real)
 RETURNS jsonb
 LANGUAGE sql
 SET search_path TO ''
AS $function$select mv_social.walk(px,py,pz,angle)$function$;
