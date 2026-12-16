-- Allesis Delen, deel 2: reacties, themamail, team-import, export met logboek, transparantie en cijfers.
-- Draaien: ná 20261215100000_delen_basis.sql. Supabase > SQL Editor > plakken > Run.

-- Reacties ---------------------------------------------------------------------------------------------------------
-- Alleen een teller. We bewaren niet wie er op de knop drukte.
create function public.delen_reageer(p_id uuid, p_soort text) returns integer language plpgsql set search_path = '' as $$
declare v integer;
begin
  if p_soort not in ('hielp','herken','dank') then raise exception 'onbekende_reactie'; end if;
  update public.delen_bijdragen set
    aantal_hielp = aantal_hielp + (p_soort = 'hielp')::int,
    aantal_herken = aantal_herken + (p_soort = 'herken')::int,
    aantal_dank = aantal_dank + (p_soort = 'dank')::int
  where id = p_id and status = 'goedgekeurd' and openbaar and soort <> 'vraag'
  returning case p_soort when 'hielp' then aantal_hielp when 'herken' then aantal_herken else aantal_dank end into v;
  return coalesce(v, 0);
end $$;

-- Themamail --------------------------------------------------------------------------------------------------------
-- Staat los van de bijdragen: er is geen enkele koppeling tussen een e-mailadres en een tekst.
create table public.delen_themamail (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email) and char_length(email) <= 254),
  aangemeld_op timestamptz not null default now(),
  bevestigd_op timestamptz,
  laatste_maand text check (laatste_maand ~ '^\d{4}-\d{2}$')
);
alter table public.delen_themamail enable row level security;
revoke all on public.delen_themamail from anon, authenticated;
grant all on public.delen_themamail to service_role;

-- Geeft het id voor de bevestigingsmail, of null als dit adres al bevestigd is of net al een mail kreeg.
create function public.delen_mail_aanmelden(p_email text) returns uuid language plpgsql set search_path = '' as $$
declare v uuid;
begin
  insert into public.delen_themamail as m (email) values (lower(trim(p_email)))
    on conflict (email) do update set aangemeld_op = now() where m.bevestigd_op is null and m.aangemeld_op < now() - interval '10 minutes'
    returning id into v;
  return v;
end $$;
create function public.delen_mail_bevestigen(p_id uuid) returns boolean language plpgsql set search_path = '' as $$
begin
  update public.delen_themamail set bevestigd_op = coalesce(bevestigd_op, now()) where id = p_id;
  return found;
end $$;
-- Afmelden wist het adres helemaal.
create function public.delen_mail_afmelden(p_id uuid) returns void language sql set search_path = '' as $$
  delete from public.delen_themamail where id = p_id;
$$;
create function public.delen_mail_verzonden(p_ids uuid[], p_maand text, p_actor text) returns void language plpgsql set search_path = '' as $$
begin
  update public.delen_themamail set laatste_maand = p_maand where id = any(p_ids);
  insert into public.delen_auditlog (actor, actie, details) values (p_actor, 'themamail_verzonden', jsonb_build_object('maand', p_maand, 'aantal', cardinality(p_ids)));
end $$;

-- Team-import ------------------------------------------------------------------------------------------------------
-- Bijdragen van het eigen team. Ze krijgen altijd herkomst 'team' en beginnen net als de rest in de wachtrij.
create function public.delen_importeren(p jsonb, p_actor text) returns integer language plpgsql set search_path = '' as $$
declare r jsonb; v_aantal integer := 0;
begin
  for r in select value from jsonb_array_elements(p) loop
    continue when exists (select 1 from public.delen_bijdragen where herkomst = 'team' and titel = r->>'titel' and tekst = r->>'tekst');
    perform public.delen_inzenden(r || '{"herkomst":"team"}'::jsonb);
    v_aantal := v_aantal + 1;
  end loop;
  insert into public.delen_auditlog (actor, actie, details) values (p_actor, 'team_import', jsonb_build_object('aantal', v_aantal, 'overgeslagen', jsonb_array_length(p) - v_aantal));
  return v_aantal;
end $$;

-- Export -----------------------------------------------------------------------------------------------------------
create table public.delen_exports (
  id uuid primary key default gen_random_uuid(),
  gemaakt_op timestamptz not null default now(),
  actor text not null,
  afnemer text not null check (char_length(trim(afnemer)) between 2 and 200),
  doel text not null check (char_length(trim(doel)) between 2 and 500),
  aantal integer not null check (aantal > 0),
  sha256 text not null check (sha256 ~ '^[0-9a-f]{64}$')
);
-- nr is het volgnummer in het bestand. Trekt iemand later in, dan kunnen we de afnemer vragen om precies dat nummer te verwijderen.
create table public.delen_export_regels (
  export_id uuid not null references public.delen_exports(id),
  nr integer not null,
  bijdrage_id uuid not null references public.delen_bijdragen(id),
  primary key (export_id, nr),
  unique (export_id, bijdrage_id)
);
create index delen_export_regels_bijdrage on public.delen_export_regels (bijdrage_id);
alter table public.delen_exports enable row level security;
alter table public.delen_export_regels enable row level security;
revoke all on public.delen_exports, public.delen_export_regels from anon, authenticated;
grant all on public.delen_exports, public.delen_export_regels to service_role;
create trigger delen_exports_vast before update or delete on public.delen_exports for each row execute function public.delen_auditlog_vast();
create trigger delen_export_regels_vast before update or delete on public.delen_export_regels for each row execute function public.delen_auditlog_vast();

-- Legt de export vast vóórdat het bestand wordt gedownload. p_ids staat in de volgorde van het bestand.
-- De regel "goedgekeurd én toestemming" wordt hier opnieuw afgedwongen, op het moment zelf en met een slot op de rijen.
create function public.delen_export_vastleggen(p_ids uuid[], p_afnemer text, p_doel text, p_sha256 text, p_actor text) returns uuid language plpgsql set search_path = '' as $$
declare v uuid; v_goed integer;
begin
  perform 1 from public.delen_bijdragen where id = any(p_ids) order by id for update;
  select count(*) into v_goed from public.delen_bijdragen where id = any(p_ids) and status = 'goedgekeurd' and ai_licentie;
  if v_goed = 0 or v_goed <> cardinality(p_ids) then raise exception 'export_bevat_bijdrage_zonder_toestemming'; end if;
  insert into public.delen_exports (actor, afnemer, doel, aantal, sha256) values (p_actor, trim(p_afnemer), trim(p_doel), v_goed, p_sha256) returning id into v;
  insert into public.delen_export_regels (export_id, nr, bijdrage_id) select v, x.nr, x.id from unnest(p_ids) with ordinality as x(id, nr);
  insert into public.delen_auditlog (actor, actie, details) values (p_actor, 'export', jsonb_build_object('export', v, 'afnemer', trim(p_afnemer), 'aantal', v_goed));
  return v;
end $$;

-- Nummers die na levering zijn ingetrokken, per export.
create function public.delen_export_ingetrokken() returns table (export_id uuid, nrs integer[]) language sql stable set search_path = '' as $$
  select r.export_id, array_agg(r.nr order by r.nr) from public.delen_export_regels r
  join public.delen_bijdragen b on b.id = r.bijdrage_id where b.status = 'ingetrokken' or not b.ai_licentie group by r.export_id;
$$;

-- Transparantie ----------------------------------------------------------------------------------------------------
-- Openbaar: alleen totalen per kwartaal. Bijdragen van het eigen team tellen niet mee.
create function public.delen_transparantie()
returns table (jaar integer, kwartaal integer, ontvangen bigint, automatisch_geweigerd bigint, goedgekeurd bigint, afgewezen bigint, geexporteerd bigint, ingetrokken bigint)
language sql stable security definer set search_path = '' as $$
  with feiten as (
    select ontvangen_op as op, 'ontvangen' as wat, 1::bigint as n from public.delen_bijdragen where herkomst = 'bezoeker'
    union all select ingetrokken_op, 'ingetrokken', 1 from public.delen_bijdragen where herkomst = 'bezoeker' and ingetrokken_op is not null
    union all select dag::timestamp at time zone 'Europe/Amsterdam', 'geweigerd', aantal from public.delen_meting where stap like 'niet\_geplaatst\_%'
    -- Elke bijdrage telt één keer per uitkomst, bij de eerste beoordeling.
    union all select min(a.tijdstip), a.actie, 1 from public.delen_auditlog a join public.delen_bijdragen b on b.id = a.bijdrage_id
      where b.herkomst = 'bezoeker' and a.actie in ('goedgekeurd','afgewezen') group by a.bijdrage_id, a.actie
    union all select e.gemaakt_op, 'geexporteerd', 1 from public.delen_export_regels r join public.delen_exports e on e.id = r.export_id
      join public.delen_bijdragen b on b.id = r.bijdrage_id where b.herkomst = 'bezoeker'
  )
  select extract(year from op at time zone 'Europe/Amsterdam')::int, extract(quarter from op at time zone 'Europe/Amsterdam')::int,
    coalesce(sum(n) filter (where wat = 'ontvangen'), 0)::bigint, coalesce(sum(n) filter (where wat = 'geweigerd'), 0)::bigint,
    coalesce(sum(n) filter (where wat = 'goedgekeurd'), 0)::bigint, coalesce(sum(n) filter (where wat = 'afgewezen'), 0)::bigint,
    coalesce(sum(n) filter (where wat = 'geexporteerd'), 0)::bigint, coalesce(sum(n) filter (where wat = 'ingetrokken'), 0)::bigint
  from feiten group by 1, 2 order by 1 desc, 2 desc;
$$;

-- Cijfers voor het beheer --------------------------------------------------------------------------------------------
create function public.delen_cijfers(p_vanaf date) returns jsonb language sql stable set search_path = '' as $$
  with b as (select * from public.delen_bijdragen where herkomst = 'bezoeker' and (ontvangen_op at time zone 'Europe/Amsterdam')::date >= p_vanaf)
  select jsonb_build_object(
    'stappen', (select coalesce(jsonb_agg(jsonb_build_object('route', route, 'stap', stap, 'aantal', n)), '[]') from (select route, stap, sum(aantal)::bigint as n from public.delen_meting where dag >= p_vanaf group by route, stap) x),
    'ontvangen', (select count(*) from b),
    'beoordeeld', (select count(*) from b where beoordeeld_op is not null),
    'goedgekeurd', (select count(distinct a.bijdrage_id) from public.delen_auditlog a join b on b.id = a.bijdrage_id where a.actie = 'goedgekeurd'),
    'ingetrokken', (select count(*) from b where status = 'ingetrokken'),
    -- De eerste keuze bij het insturen, ook als iemand die later introk.
    'openbaar', (select count(*) from public.delen_toestemmingen t join b on b.id = t.bijdrage_id where t.soort = 'openbaar' and t.gegeven),
    'ai_licentie', (select count(*) from public.delen_toestemmingen t join b on b.id = t.bijdrage_id where t.soort = 'ai_licentie' and t.gegeven)
  );
$$;

-- Opruimen: nu ook aanmeldingen voor de themamail die na 7 dagen niet zijn bevestigd.
create or replace function public.delen_opruimen() returns jsonb language plpgsql set search_path = '' as $$
declare v_teksten integer; v_meldingen integer; v_mail integer;
begin
  update public.delen_bijdragen set titel = '', tekst = '', slug = null, signalen = '{}'
    where status = 'afgewezen' and tekst || titel <> '' and beoordeeld_op < now() - interval '30 days';
  get diagnostics v_teksten = row_count;
  update public.delen_meldingen set toelichting = null where toelichting is not null and afgehandeld_op < now() - interval '90 days';
  get diagnostics v_meldingen = row_count;
  delete from public.delen_themamail where bevestigd_op is null and aangemeld_op < now() - interval '7 days';
  get diagnostics v_mail = row_count;
  return jsonb_build_object('afgewezen_gewist', v_teksten, 'toelichtingen_gewist', v_meldingen, 'onbevestigde_mail_gewist', v_mail);
end $$;

-- Rechten ----------------------------------------------------------------------------------------------------------
revoke execute on function public.delen_reageer(uuid, text), public.delen_mail_aanmelden(text), public.delen_mail_bevestigen(uuid), public.delen_mail_afmelden(uuid),
  public.delen_mail_verzonden(uuid[], text, text), public.delen_importeren(jsonb, text), public.delen_export_vastleggen(uuid[], text, text, text, text),
  public.delen_export_ingetrokken(), public.delen_cijfers(date), public.delen_transparantie() from public, anon, authenticated;
grant execute on function public.delen_reageer(uuid, text), public.delen_mail_aanmelden(text), public.delen_mail_bevestigen(uuid), public.delen_mail_afmelden(uuid),
  public.delen_mail_verzonden(uuid[], text, text), public.delen_importeren(jsonb, text), public.delen_export_vastleggen(uuid[], text, text, text, text),
  public.delen_export_ingetrokken(), public.delen_cijfers(date), public.delen_transparantie() to service_role;
grant execute on function public.delen_transparantie() to anon, authenticated;
