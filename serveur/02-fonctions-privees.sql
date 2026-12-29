-- Mossyvale : fonctions de mv_prive (tableau de bord, alertes) et de mv_social (amis, visites, duels, échanges).

-- ---------- mv_prive ----------
CREATE OR REPLACE FUNCTION mv_prive.nouvelle_inscription()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 begin
  perform mv_prive.prevenir('Nouvelle inscription sur Mossyvale','Ton jeu compte maintenant '||(select count(*) from auth.users)||' inscrits.');
 exception when others then null; -- une alerte en panne ne bloque jamais une inscription
 end;
 return new;
end $function$;

CREATE OR REPLACE FUNCTION mv_prive.prevenir(titre text, texte text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare c text;
begin
 -- Au plus 30 alertes par heure, pour ne pas inonder en cas de robots.
 delete from mv_prive.alertes where envoyee<now()-interval '1 day';
 if (select count(*) from mv_prive.alertes where envoyee>now()-interval '1 hour')>=30 then return; end if;
 select valeur into c from mv_prive.reglages where cle='canal';
 insert into mv_prive.alertes default values;
 perform net.http_post(url:='https://ntfy.sh/', body:=jsonb_build_object('topic',c,'title',titre,'message',texte,'tags',jsonb_build_array('seedling'),'click','https://nicop1468.github.io/Mossyvale/'));
end $function$;

CREATE OR REPLACE FUNCTION mv_prive.resume_parcours()
 RETURNS jsonb
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
 with n as (select * from mv_prive.parcours where not ancien and debut>now()-interval '30 days')
 select jsonb_build_object('etapes',(select jsonb_agg((select count(*) from n where faits&(1<<k)>0) order by k) from generate_series(0,9) k),
  'lances',(select count(*) from n where faits&3074>0),'prets',(select count(*) from n where faits&2050>0),
  'minutes',(select coalesce(round(percentile_cont(.5) within group(order by minutes)),0) from n where faits&2>0),
  'anciens_nouveaux',(select count(*) from n where debut<now()-interval '1 day' and faits&2>0),'revenus',(select count(*) from n where debut<now()-interval '1 day' and faits&2>0 and jours>1),
  'charge',(select round(percentile_cont(.5) within group(order by charge)/1000.0) from n where charge>0),'ips',(select round(percentile_cont(.5) within group(order by ips)) from n where ips>0),
  'itch',(select count(*) from n where source='itch'),'anglais',(select count(*) from n where langue='en'))
$function$;

-- ---------- mv_social ----------
CREATE OR REPLACE FUNCTION mv_social.keep_history90()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
       begin
        if not exists (select from public.mossyvale_history h where h.player = old.player and h.saved_at > now() - interval '10 minutes') then
          insert into public.mossyvale_history(player, revision, state) values (old.player, old.revision, old.state) on conflict do nothing;
            delete from public.mossyvale_history h where h.player = old.player and h.revision <= (
               select x.revision from public.mossyvale_history x where x.player = old.player order by x.revision desc offset 10 limit 1);
                end if;
                 return null;
                 end $function$;

CREATE OR REPLACE FUNCTION mv_social.mail(op text, code_in text, body text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid(); peer uuid; thread mv_social.links; result jsonb;
begin
 if me is null then raise exception 'login'; end if;
 insert into mv_social.people(uid) values(me) on conflict(uid) do nothing;
 if op='list' then
 select jsonb_build_object('code',(select code from mv_social.people where uid=me),
 'contacts',coalesce(jsonb_agg(jsonb_build_object('code',p.code,'name',left(s.state->>'name',16),
 'kind',case when l.accepted then 'friend' when l.sender=me then 'out' else 'in' end,
 'latest',(select max(id) from mv_social.letters where chat=l.id and author<>me)) order by l.id desc),'[]'))
 into result from mv_social.links l join mv_social.people p on p.uid=case when l.sender=me then l.recipient else l.sender end
 left join public.mossyvale_saves s on s.player=p.uid where me in(l.sender,l.recipient);
 return result;
 end if;
 select uid into peer from mv_social.people where code=code_in;
 if peer is null or peer=me then raise exception 'unknown_player'; end if;
 if op='invite' then
 update mv_social.people set next_invite=now()+interval '5 seconds' where uid=me and (next_invite is null or next_invite<=now());
 if not found then raise exception 'slow_down'; end if;
 if (select count(*) from mv_social.links where sender=me and not accepted)>=20 then raise exception 'limit_invites'; end if;
 insert into mv_social.links(sender,recipient) values(me,peer) on conflict do nothing;
 if not found then raise exception 'already'; end if;
 return 'true';
 end if;
 select * into thread from mv_social.links where least(sender,recipient)=least(me,peer) and greatest(sender,recipient)=greatest(me,peer) for update;
 if not found then raise exception 'no_link'; end if;
 if op='accept' and thread.recipient=me then update mv_social.links set accepted=true where id=thread.id; return 'true';
 elsif op='remove' then delete from mv_social.links where id=thread.id; return 'true';
 end if;
 if not thread.accepted then raise exception 'not_friends'; end if;
 if op='send' then
 if body is null or length(body)>400 or body !~ '[^[:space:]]' then raise exception 'invalid_message'; end if;
 update mv_social.people set next_chat=now()+interval '800 milliseconds' where uid=me and (next_chat is null or next_chat<=now());
 if not found then raise exception 'slow_down'; end if;
 insert into mv_social.letters(chat,author,message) values(thread.id,me,body);
 delete from mv_social.letters where chat=thread.id and id <= (select id from mv_social.letters where chat=thread.id order by id desc offset 100 limit 1);
 elsif op is distinct from 'read' then raise exception 'bad_action'; end if;
 select coalesce(jsonb_agg(jsonb_build_object('id',id,'mine',author=me,'text',message,'time',sent) order by id),'[]') into result from mv_social.letters where chat=thread.id;
 return result;
end $function$;

CREATE OR REPLACE FUNCTION mv_social.walk(px real, py real, pz real, angle real)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid(); result jsonb;
begin
 if me is null then raise exception 'login'; end if;
 if px is null then delete from mv_social.trail where uid=me; return '[]'; end if;
 if not (abs(px)<=1000 and abs(py)<=500 and abs(pz)<=1000 and abs(angle)<=7) then raise exception 'range'; end if;
 if not exists(select 1 from mv_social.people where uid=me) then insert into mv_social.people(uid) values(me) on conflict do nothing; end if;
 insert into mv_social.trail as t values(me,px,py,pz,angle,now())
 on conflict(uid) do update set x=px,y=py,z=pz,face=angle,touched=now() where t.touched<now()-interval '200 ms';
 delete from mv_social.trail where touched<now()-interval '25 seconds';
 select coalesce(jsonb_agg(jsonb_build_object('code',p.code,'name',left(s.state->>'name',16),'x',t.x,'y',t.y,'z',t.z,'angle',t.face)),'[]')
 into result from mv_social.links l join mv_social.trail t on t.uid=case when l.sender=me then l.recipient else l.sender end
 join mv_social.people p on p.uid=t.uid left join public.mossyvale_saves s on s.player=t.uid
 where me in(l.sender,l.recipient) and l.accepted and t.touched>now()-interval '7 seconds';
 return result;
end $function$;

CREATE OR REPLACE FUNCTION mv_social.presence(px real, py real, pz real, angle real, mode_in text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid(); result jsonb;
begin
 if me is null then raise exception 'login'; end if;
 if mode_in is null or mode_in not in ('free','quest','battle','fishing','trial','hidden') then raise exception 'invalid activity'; end if;
 if mode_in='hidden' then delete from mv_social.trail where uid=me;
 else
 if not (abs(px)<=1000 and abs(py)<=500 and abs(pz)<=1000 and abs(angle)<=7) then raise exception 'range'; end if;
 if not exists(select 1 from mv_social.people where uid=me) then insert into mv_social.people(uid) values(me) on conflict do nothing; end if;
 insert into mv_social.trail as t values(me,px,py,pz,angle,now(),mode_in)
 on conflict(uid) do update set x=px,y=py,z=pz,face=angle,activity=mode_in,touched=now() where t.activity<>mode_in or t.touched<now()-interval '200 ms';
 end if;
 delete from mv_social.trail where touched<now()-interval '25 seconds';
 select coalesce(jsonb_agg(jsonb_build_object('code',p.code,'name',left(s.state->>'name',16),'x',t.x,'y',t.y,'z',t.z,'angle',t.face,'activity',t.activity)),'[]')
 into result from mv_social.links l join mv_social.trail t on t.uid=case when l.sender=me then l.recipient else l.sender end
 join mv_social.people p on p.uid=t.uid left join public.mossyvale_saves s on s.player=t.uid
 where me in(l.sender,l.recipient) and l.accepted and t.touched>now()-interval '7 seconds';
 return result;
end $function$;

CREATE OR REPLACE FUNCTION mv_social.live32(px real, py real, pz real, angle real, mode_in text, pet_in jsonb, gesture_in text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid(); result jsonb;
begin
 if me is null then raise exception 'login'; end if;
 if gesture_in is not null and gesture_in not in ('wave','love','joy','wow','dance','sorry') then raise exception 'gesture'; end if;
 if pet_in is not null and not coalesce(jsonb_typeof(pet_in)='object' and pet_in->>'i' ~ '^([0-9]|1[0-9]|[2-4][0-9]|5[0-4])$',false) then raise exception 'pet'; end if;
 perform mv_social.presence(px,py,pz,angle,mode_in);
 if mode_in<>'hidden' then
 update mv_social.trail set buddy32=case when pet_in is not null then jsonb_build_object('i',(pet_in->>'i')::int,'rare',pet_in->>'rare'='true','evo',pet_in->>'evo'='true') end,
 gesture32=coalesce(gesture_in,gesture32),at32=case when gesture_in is null then at32 else clock_timestamp() end
 where uid=me and (gesture_in is not null or buddy32 is distinct from pet_in);
 end if;
 select coalesce(jsonb_agg(jsonb_build_object('code',p.code,'name',left(s.state->>'name',16),'x',t.x,'y',t.y,'z',t.z,'angle',t.face,'activity',t.activity,
 'look',case when jsonb_typeof(s.state->'look')='object' and pg_column_size(s.state->'look')<600 then s.state->'look' end,
 'buddy',t.buddy32,'gesture',case when t.at32>now()-interval '4 seconds' then t.gesture32 end,'stamp',t.at32,
 'letter', (select jsonb_build_object('id',m.id,'text',left(m.message,110)) from mv_social.letters m where m.chat=l.id and m.author=t.uid and m.sent>now()-interval '9 seconds' order by m.id desc limit 1))),'[]')
 into result from mv_social.links l join mv_social.trail t on t.uid=case when l.sender=me then l.recipient else l.sender end
 join mv_social.people p on p.uid=t.uid left join public.mossyvale_saves s on s.player=t.uid
 where me in(l.sender,l.recipient) and l.accepted and t.touched>now()-interval '7 seconds';
 return result;
end $function$;

CREATE OR REPLACE FUNCTION mv_social.sea_live82(px real, pz real, angle real, boat boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid();result jsonb;
begin
 if me is null then raise exception 'login';end if;
 if px is null then delete from mv_social.sea82 where uid=me;return '[]';end if;
 if not coalesce(abs(px)<=28 and abs(pz)<=26 and abs(angle)<=7 and boat is not null,false) then raise exception 'range';end if;
 delete from mv_social.trail where uid=me;
 insert into mv_social.sea82 as t values(me,px,pz,angle,boat,now())
 on conflict(uid) do update set x=px,z=pz,face=angle,sail=boat,touched=now() where t.touched<now()-interval '200 ms';
 delete from mv_social.sea82 where touched<now()-interval '25 seconds';
 select coalesce(jsonb_agg(jsonb_build_object('code',p.code,'name',left(s.state->>'name',16),'x',t.x,'z',t.z,'angle',t.face,'sail',t.sail)),'[]')
 into result from mv_social.links l join mv_social.sea82 t on t.uid=case when l.sender=me then l.recipient else l.sender end
 join mv_social.people p on p.uid=t.uid left join public.mossyvale_saves s on s.player=t.uid
 where me in(l.sender,l.recipient) and l.accepted and t.touched>now()-interval '5 seconds';
 return result;
end $function$;

CREATE OR REPLACE FUNCTION mv_social.tower_board(week_in boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid(); result jsonb; wk text:=to_char(now() at time zone 'Europe/Paris','IYYY-IW');
begin
 if me is null then raise exception 'login'; end if;
 with v as (
  select s.player, left(s.state->>'name',16) as nom,
   case when jsonb_typeof(s.state->'team'->0->'i')='number' then s.state->'team'->0->'i' end as pet,
   case when week_in then case when s.state->'tour'->>'sem'=wk then s.state->'tour'->>'semBest' end else s.state->'tour'->>'best' end as t
  from public.mossyvale_saves s
  where s.state->'tour'->>'public'='true'
 ), r as (
  select player, nom, pet, t::int as etage, rank() over(order by t::int desc) as rang from v where t ~ '^[1-9][0-9]{0,2}$' and t::int<=300
 )
 select jsonb_build_object('week',wk,'total',(select count(*) from r),
  'me',(select jsonb_build_object('rang',rang,'etage',etage) from r where player=me),
  'top',coalesce((select jsonb_agg(jsonb_build_object('rang',rang,'nom',nom,'etage',etage,'pet',pet,'moi',player=me) order by rang,nom) from (select * from r order by rang,nom limit 20) q),'[]'::jsonb))
 into result;
 return result;
end $function$;

CREATE OR REPLACE FUNCTION mv_social.home33(op text, code_in text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid(); other_id uuid; pair bigint; result jsonb;
begin
 if me is null then raise exception 'login'; end if;
 if op='list' then
 select coalesce(jsonb_agg(jsonb_build_object('code',p.code,'name',left(s.state->>'name',16),
 'mine',v.host=me,'until',v.until_at)),'[]') into result
 from mv_social.visits33 v join mv_social.links l on l.id=v.link
 join mv_social.people p on p.uid=case when l.sender=me then l.recipient else l.sender end
 left join public.mossyvale_saves s on s.player=p.uid
 where me in (l.sender,l.recipient) and l.accepted and v.until_at>now();
 return result;
 end if;
 select p.uid,l.id into other_id,pair from mv_social.people p join mv_social.links l
 on ((l.sender=me and l.recipient=p.uid) or (l.recipient=me and l.sender=p.uid))
 where p.code=code_in and l.accepted;
 if pair is null then raise exception 'not_friends'; end if;
 if op='invite' then
 insert into mv_social.visits33 values(pair,me,now()+interval '30 minutes')
 on conflict(link,host) do update set until_at=excluded.until_at;
 return 'true';
 elsif op='revoke' then
 delete from mv_social.visits33 where link=pair and host=me;
 return 'true';
 elsif op in ('visit','check') then
 if not exists(select from mv_social.visits33 where link=pair and host=other_id and until_at>now()) then raise exception 'private'; end if;
 if op='check' then return 'true'; end if;
 select jsonb_build_object('name',left(state->>'name',16),'large',state->'large'='true'::jsonb,
 'paint',state->'paint','rug',state->'rug','paper',state->'paper','floor',state->'floor','decor',state->'decor')
 into result from public.mossyvale_saves where player=other_id;
 if result is null then raise exception 'missing'; end if;
 return result;
 end if;
 raise exception 'invalid';
end $function$;

CREATE OR REPLACE FUNCTION mv_social.duel36(op text, code_in text, match_in uuid, step_in integer, move_in integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid:=auth.uid(); pair bigint; d mv_social.duels36; i int; j int; own int; damage int; factor numeric; available boolean;
begin
 if me is null then raise exception 'login'; end if;
 if op='list' then
 return (select coalesce(jsonb_agg(jsonb_build_object('code',p.code,'mine',v.host=me,'token',v.token,'step',v.step)),'[]')
 from mv_social.duels36 v join mv_social.links l on l.id=v.link
 join mv_social.people p on p.uid=case when l.sender=me then l.recipient else l.sender end
 where me in (l.sender,l.recipient) and l.accepted and v.winner=0 and v.expires>now());
 end if;
 select l.id into pair from mv_social.links l join mv_social.people p on p.uid=case when l.sender=me then l.recipient else l.sender end
 where me in (l.sender,l.recipient) and l.accepted and p.code=code_in for update of l;
 if pair is null then raise exception 'not_friends';end if;
 select * into d from mv_social.duels36 where link=pair for update;
 available:=not found or d.expires<=now();
 if op in ('invite','accept') then
 select (state->'team'->0->>'i')::int into own from public.mossyvale_saves where player=me;
 if own is null or own not between 0 and 54 then raise exception 'team';end if;
 end if;
 if op='invite' then
 if not available and d.winner=0 then raise exception 'busy';end if;
 delete from mv_social.duels36 where link=pair;
 insert into mv_social.duels36(link,host,species) values(pair,me,array[own,-1]) returning * into d;
 else
 if available or match_in is distinct from d.token then raise exception 'expired';end if;
 i:=case when d.host=me then 1 else 2 end;j:=3-i;
 if op='accept' and i=2 and d.step=-1 and d.winner=0 then
 d.species[2]:=own;d.step:=0;
 elsif op='stop' and d.winner=0 then d.winner:=j;
 elsif op='play' and d.winner=0 and d.step>=0 and step_in=d.step and i=1+d.step%2 and move_in between 0 and 3 then
 if move_in=2 and d.cooldown[i]>0 then raise exception 'cooldown'; end if;
 d.cooldown[i]:=greatest(d.cooldown[i]-1,0);
 if move_in=3 then d.hp[i]:=least(43,d.hp[i]+5);
 else
 factor:=(array[1,.65,1.5])[1+((d.species[j]-d.species[i])%3+3)%3];
 damage:=case when move_in=0 then 7 when move_in=1 then round(11*factor) else round(17*factor) end;
 if d.action=3 then damage:=greatest(1,round(damage*.26));end if;
 d.hp[j]:=greatest(0,d.hp[j]-damage);
 if d.hp[j]=0 then d.winner:=i;end if;
 if move_in=2 then d.cooldown[i]:=2;end if;
 end if;
 d.action:=move_in;d.step:=d.step+1;
 if d.step>=60 and d.winner=0 then d.winner:=case when d.hp[1]=d.hp[2] then 3 when d.hp[1]>d.hp[2] then 1 else 2 end; end if;
 elsif op is distinct from 'poll' then raise exception 'invalid_turn';
 end if;
 if op<>'poll' then
 update mv_social.duels36 set step=d.step,species=d.species,hp=d.hp,cooldown=d.cooldown,action=d.action,winner=d.winner,expires=now()+interval '3 minutes' where link=pair;
 end if;
 end if;
 return jsonb_build_object('token',d.token,'side',case when me=d.host then 1 else 2 end,'step',d.step,'species',d.species,'hp',d.hp,'cd',d.cooldown,'action',d.action,'winner',d.winner);
end $function$;

CREATE OR REPLACE FUNCTION mv_social.pet78(p jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 IMMUTABLE
 SET search_path TO ''
AS $function$
declare
 i int:=(p->>'i')::int;l int:=(p->>'l')::int; evolved boolean:=coalesce((p->>'evo')::boolean,false);
begin
 if i is null or i not between 0 and 54 or l is null or l not between 1 and 200 then raise exception 'item';end if;
 return jsonb_build_object('i',i,'l',l,'rare',coalesce((p->>'rare')::boolean,false),'evo',evolved,
 'hp',greatest(0,least((p->>'hp')::int,18+5*l+case when evolved then 8 else 0 end)),
 'xp',greatest(0,least(coalesce((p->>'xp')::int,0),10*l-1)),'aff',greatest(0,least(100,coalesce((p->>'aff')::int,0))));
end $function$;

CREATE OR REPLACE FUNCTION mv_social.club64(op text, args jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 me uuid:=auth.uid(); who uuid; h uuid; pid uuid; item text; cost text; debit text; credit text;
 allowed text[]:=array['Bois','Graine','Potion','Poisson','Carotte','Cristal','Cocon'];
 s public.mossyvale_saves; p mv_social.parcel64; c mv_social.camp64;
 idx int;target int;reserve jsonb;creature jsonb;seen78 jsonb;bag jsonb; result jsonb; act text; n int; val int;
begin
 if me is null then raise exception 'login'; end if;
 if op='list' then
 select jsonb_build_object('parcels',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'fromMe',a.sender=me,'pet',a.pet,'give',a.give,'want',a.want,'state',a.state,
 'name',left(b.state->>'name',16)) order by a.made desc)
 from mv_social.parcel64 a left join public.mossyvale_saves b on b.player=case when a.sender=me then a.recipient else a.sender end
 where a.sender=me or (a.recipient=me and a.state='open' and exists(select from mv_social.links l where l.accepted and (l.sender,l.recipient) in ((a.sender,me),(me,a.sender))))),'[]'::jsonb),
 'camps',coalesce((select jsonb_agg(jsonb_build_object('host',t.code,'mine',g.host=me,'joined',me=any(g.members),'name',left(b.state->>'name',16),
 'codes',case when me=g.host then (select jsonb_agg(r.code) from mv_social.people r where r.uid=any(g.members)) end,'sent',case when me=g.host then (select jsonb_agg(r.code) from mv_social.people r where r.uid=any(g.invites)) end,'count',cardinality(g.members),'boss',g.boss,'hp',g.hp,'turn',g.turn,'acted',me=any(g.acted),'moves',cardinality(g.acted),
 'players',case when me=any(g.members) then (select jsonb_agg(left(z.state->>'name',16)) from public.mossyvale_saves z where z.player=any(g.members)) end))
 from mv_social.camp64 g join mv_social.people t on t.uid=g.host left join public.mossyvale_saves b on b.player=g.host
 where g.expires>now() and (me=g.host or ((me=any(g.invites) or me=any(g.members)) and exists(select from mv_social.links l where l.accepted and (l.sender,l.recipient) in ((g.host,me),(me,g.host)))))),'[]'::jsonb)) into result;
 return result;
 end if;
 if op in ('offer','invite','join','decline','yard','gardenInvite','gardenCheck') then
 select u.uid into who from mv_social.people u join mv_social.links l on (l.sender,l.recipient) in ((u.uid,me),(me,u.uid))
 where l.accepted and u.code=args->>'code' for share of l;
 if who is null then raise exception 'friend';end if;
 end if;
 if op='gardenInvite' then
 perform mv_social.home33('invite',args->>'code');
 update mv_social.visits33 v set garden_until64=v.until_at from mv_social.links l where l.id=v.link and v.host=me and who in(l.sender,l.recipient);
 return 'true';
 end if;
 if op in ('yard','gardenCheck') then
 perform mv_social.home33('check',args->>'code');
 if not exists(select from mv_social.visits33 v join mv_social.links l on l.id=v.link where me in(l.sender,l.recipient) and v.host=who and v.garden_until64>now()) then raise exception 'private';end if;
 if op='gardenCheck' then return 'true';end if;
 return (select jsonb_build_object('items',state#>'{yard43,items}','wall',state#>'{yard43,wall}','roof',state#>'{yard43,roof}','large',state->'large',
 'hens',coalesce(jsonb_array_length(state#>'{farm37,hens}'),1),'plots',(select jsonb_agg(case when x->'id' is null then null else jsonb_build_object('id',x->'id','wet',x->'wet','ripe',(x->>'end')::numeric<=(state->>'clock')::numeric) end) from jsonb_array_elements(state#>'{farm37,plots}') x)) from public.mossyvale_saves where player=who);
 end if;
 if op='offer' and args ? 'pet' then
 if args->>'pet' !~ '^[0-9]{1,5}$' then raise exception 'item';end if;
 select * into s from public.mossyvale_saves where player=me for update;
 if not found or s.revision is distinct from (args->>'rev')::int then raise exception 'stale'; end if;
 if (select count(*) from mv_social.parcel64 where sender=me)>=12 then raise exception 'full';end if;
 target:=nullif(args->>'species','')::int;
 if target is not null and target not between 0 and 54 then raise exception 'item';end if;
 idx:=(args->>'pet')::int; reserve:=s.state->'box'; creature:=reserve->idx;
 if creature is null or idx is null then raise exception 'stock';end if;
 creature:=mv_social.pet78(creature);
 insert into mv_social.parcel64(sender,recipient,give,want,pet) values(me,who,'Compagnon',target::text,creature);
 reserve:=reserve-idx;
 update public.mossyvale_saves set revision=s.revision+1,save_id=gen_random_uuid(),state=jsonb_set(s.state,'{box}',reserve) where player=me;
 return jsonb_build_object('revision',s.revision+1,'bag',s.state->'bag','box',reserve);
 end if;


 if op in ('offer','take','return','claim','refuse') then
 if op<>'offer' then
 select * into p from mv_social.parcel64 where id=(args->>'id')::uuid for update;
 if not found then raise exception 'closed';end if;
 if p.pet is not null and op<>'refuse' then
 select * into s from public.mossyvale_saves where player=me for update;
 if not found or s.revision is distinct from (args->>'rev')::int then raise exception 'stale';end if;
 reserve:=coalesce(s.state->'box','[]'::jsonb);
 if jsonb_typeof(reserve)<>'array' then raise exception 'stock'; end if;
 if op='take' and p.recipient=me and p.state='open' then
 perform from mv_social.links l where l.accepted and (l.sender,l.recipient) in ((p.sender,me),(me,p.sender)) for share;
 if not found then raise exception 'friend';end if;
 if p.want is not null then
 idx:=(args->>'pet')::int;
 if idx is null or idx<0 or (reserve->idx->>'i')::int is distinct from p.want::int then raise exception 'stock';end if;
 creature:=mv_social.pet78(reserve->idx);reserve:=reserve-idx;
 update mv_social.parcel64 set state='paid',pet=creature where id=p.id;
 else delete from mv_social.parcel64 where id=p.id;end if;
 elsif p.sender=me and ((op='return' and p.state='open') or (op='claim' and p.state in ('paid','back'))) then
 delete from mv_social.parcel64 where id=p.id;
 else raise exception 'closed';end if;
 reserve:=reserve||jsonb_build_array(p.pet);
 seen78:=coalesce(s.state->'seen','{}'::jsonb);
 seen78:=jsonb_set(seen78,array[p.pet->>'i'],to_jsonb(greatest(coalesce((seen78->>(p.pet->>'i'))::int,0),case when (p.pet->>'rare')::boolean then 2 else 1 end)));
 update public.mossyvale_saves set revision=s.revision+1,save_id=gen_random_uuid(),state=s.state||jsonb_build_object('box',reserve,'seen',seen78) where player=me;
 return jsonb_build_object('revision',s.revision+1,'bag',s.state->'bag','box',reserve,'seen',seen78);
 end if;


 if op='refuse' and p.recipient=me and p.state='open' then
 update mv_social.parcel64 set state='back' where id=p.id;return '{}'::jsonb;
 elsif op='take' and p.recipient=me and p.state='open' then
 perform from mv_social.links l where l.accepted and (l.sender,l.recipient) in ((p.sender,me),(me,p.sender)) for share;
 if not found then raise exception 'friend';end if;
 debit:=p.want;credit:=p.give;
 if p.want is null then delete from mv_social.parcel64 where id=p.id;
 else update mv_social.parcel64 set state='paid' where id=p.id;end if;
 elsif op='return' and p.sender=me and p.state='open' then
 credit:=p.give;delete from mv_social.parcel64 where id=p.id;
 elsif op='claim' and p.sender=me and p.state in ('paid','back') then
 credit:=case when p.state='paid' then p.want else p.give end;delete from mv_social.parcel64 where id=p.id;
 else raise exception 'closed';end if;
 else
 debit:=args->>'give';cost:=nullif(args->>'want','');
 if debit is null or not(debit=any(allowed)) or cost=debit or (cost is not null and not(cost=any(allowed))) then raise exception 'item';end if;
 end if;
 select * into s from public.mossyvale_saves where player=me for update;
 if not found or s.revision is distinct from (args->>'rev')::int then raise exception 'stale'; end if;
 if op='offer' then
 if (select count(*) from mv_social.parcel64 where sender=me)>=12 then raise exception 'full';end if;
 insert into mv_social.parcel64(sender,recipient,give,want) values(me,who,debit,cost);
 end if;
 bag:=s.state->'bag';
 if jsonb_typeof(bag) is distinct from 'object' then raise exception 'bag';end if;
 if debit is not null then
 val:=coalesce((bag->>debit)::int,0);
 if val<1 then raise exception 'stock';end if;
 bag:=jsonb_set(bag,array[debit],to_jsonb(val-1));
 end if;
 if credit is not null then bag:=jsonb_set(bag,array[credit],to_jsonb(coalesce((bag->>credit)::int,0)+1));end if;
 update public.mossyvale_saves set revision=s.revision+1,save_id=gen_random_uuid(),state=jsonb_set(s.state,'{bag}',bag) where player=me;
 return jsonb_build_object('revision',s.revision+1,'bag',bag);
 end if;
 -- Sérialiser les changements d'équipe de cette petite bêta.
 perform pg_advisory_xact_lock(640061);
 delete from mv_social.camp64 where expires<=now();
 select * into c from mv_social.camp64 where me=any(members);
 if op='invite' then
 if c.host is null then
 insert into mv_social.camp64(host,members,expires) values(me,array[me],now()+interval '30 min') returning * into c;
 end if;
 if c.host<>me or c.boss>0 or who=any(c.members) or cardinality(c.members)>=4 or cardinality(c.invites)>=12 then raise exception 'busy';end if;
 update mv_social.camp64 set invites=array_append(array_remove(invites,who),who),expires=now()+interval '30 min' where host=me;
 elsif op='decline' then
 update mv_social.camp64 set invites=array_remove(invites,me) where host=who;
 elsif op='join' then
 if c.host is not null then raise exception 'busy';end if;
 update mv_social.camp64 set members=array_append(members,me),invites=array_remove(invites,me)
 where host=who and me=any(invites) and cardinality(members)<4 and boss=0;
 if not found then raise exception 'full';end if;
 elsif op='leave' and c.host is not null then
 if c.host=me then delete from mv_social.camp64 where host=me;
 else update mv_social.camp64 set members=array_remove(members,me),boss=0,hp=0,acted='{}',power=0 where host=c.host;end if;
 elsif op='start' and c.host=me and cardinality(c.members)>=2 and c.boss=0 then
 update mv_social.camp64 set boss=cardinality(members)*11,hp=12,turn=turn+1,power=0,acted='{}',invites='{}' where host=me;
 elsif op='stop' and c.host=me then
 update mv_social.camp64 set boss=0,hp=0,power=0,acted='{}' where host=me;
 elsif op='move' and c.boss>0 and c.hp>0 and not(me=any(c.acted)) and c.turn=(args->>'turn')::int and (args->>'move') in ('hit','heal') then
 if c.host<>me and not exists(select from mv_social.links l where l.accepted and (l.sender,l.recipient) in ((c.host,me),(me,c.host))) then raise exception 'friend';end if;
 c.acted:=array_append(c.acted,me);
 if args->>'move'='hit' then c.power:=c.power+3;else c.hp:=least(12,c.hp+4);end if;
 if cardinality(c.acted)=cardinality(c.members) then
 c.boss:=greatest(0,c.boss-c.power);c.turn:=c.turn+1;c.power:=0;c.acted:='{}';
 if c.boss>0 then c.hp:=greatest(0,c.hp-4);else insert into mv_social.parcel64(sender,recipient,give,state) select member,member,'Cristal','back' from unnest(c.members) as t(member);end if;
 end if;
 update mv_social.camp64 set boss=c.boss,hp=c.hp,turn=c.turn,power=c.power,acted=c.acted where host=c.host;
 else raise exception 'busy';end if;
 return '{}'::jsonb;
end $function$;
