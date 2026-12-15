-- Allesis Delen, deel 1: bijdragen, toestemming, controle, meldingen, auditlog en meting.
-- Draaien: Supabase > SQL Editor > plakken > Run. Raakt geen bestaande tabellen.
--
-- Uitgangspunten
--  * Schrijven kan alleen met de service role (server-routes). anon en authenticated hebben geen schrijfrechten.
--  * anon en authenticated lezen alleen goedgekeurde én openbare rijen, en alleen de kolommen die op de site staan.
--  * Geen kolommen voor IP-adres, user-agent of andere gegevens over de bezoeker.

create table public.delen_bijdragen (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  soort text not null check (soort in ('tip','verhaal','brief','wijsheid','ingesproken','vraag','antwoord')),
  thema text not null check (thema ~ '^[a-z0-9-]{2,40}$'),
  titel text not null check (char_length(titel) <= 160),
  tekst text not null check (char_length(tekst) <= 6000),
  vraag_id uuid references public.delen_bijdragen(id) on delete set null,
  herkomst text not null default 'bezoeker' check (herkomst in ('bezoeker','team')),
  status text not null default 'in_wacht' check (status in ('in_wacht','goedgekeurd','afgewezen','ingetrokken')),
  openbaar boolean not null default false,
  ai_licentie boolean not null default false,
  kwaliteit smallint not null default 0 check (kwaliteit between 0 and 100),
  moderatie text not null default 'niet_gecontroleerd' check (moderatie in ('schoon','twijfel','niet_gecontroleerd')),
  signalen text[] not null default '{}',
  reden text,
  code_hash text,
  voorwaarden_versie text not null,
  aantal_hielp integer not null default 0 check (aantal_hielp >= 0),
  aantal_herken integer not null default 0 check (aantal_herken >= 0),
  aantal_dank integer not null default 0 check (aantal_dank >= 0),
  ontvangen_op timestamptz not null default now(),
  beoordeeld_op timestamptz,
  gepubliceerd_op timestamptz,
  ingetrokken_op timestamptz,
  constraint delen_ingetrokken_is_leeg check (status <> 'ingetrokken' or (titel = '' and tekst = '' and not openbaar and not ai_licentie)),
  constraint delen_tip_is_kort check (soort <> 'tip' or char_length(tekst) <= 280)
);
create index delen_bijdragen_openbaar on public.delen_bijdragen (thema, gepubliceerd_op desc) where status = 'goedgekeurd' and openbaar;
create index delen_bijdragen_wachtrij on public.delen_bijdragen (status, ontvangen_op);
create index delen_bijdragen_code on public.delen_bijdragen (code_hash);
create index delen_bijdragen_vraag on public.delen_bijdragen (vraag_id);

-- Elke keuze wordt een regel: ook "nee", en ook een latere intrekking.
create table public.delen_toestemmingen (
  id bigint generated always as identity primary key,
  bijdrage_id uuid not null references public.delen_bijdragen(id) on delete cascade,
  soort text not null check (soort in ('openbaar','ai_licentie')),
  gegeven boolean not null,
  versie text not null,
  tijdstip timestamptz not null default now()
);
create index delen_toestemmingen_bijdrage on public.delen_toestemmingen (bijdrage_id);

create table public.delen_meldingen (
  id bigint generated always as identity primary key,
  bijdrage_id uuid not null references public.delen_bijdragen(id) on delete cascade,
  reden text not null check (reden in ('persoonsgegevens','haat','bedreiging','illegaal','zorgen','onjuist','anders')),
  toelichting text check (char_length(toelichting) <= 500),
  gemeld_op timestamptz not null default now(),
  afgehandeld_op timestamptz
);
create index delen_meldingen_open on public.delen_meldingen (bijdrage_id) where afgehandeld_op is null;

-- bijdrage_id zonder foreign key: het logboek blijft staan, wat er ook met de bijdrage gebeurt. Nooit tekst van een bijdrage in details.
create table public.delen_auditlog (
  id bigint generated always as identity primary key,
  tijdstip timestamptz not null default now(),
  actor text not null,
  actie text not null,
  bijdrage_id uuid,
  details jsonb not null default '{}'::jsonb
);
create index delen_auditlog_tijd on public.delen_auditlog (tijdstip desc);

-- Alleen optellingen per dag. Er is geen rij per bezoeker.
create table public.delen_meting (
  dag date not null,
  route text not null check (route ~ '^[a-z_]{2,20}$'),
  stap text not null check (stap ~ '^[a-z_]{2,30}$'),
  aantal bigint not null default 0,
  primary key (dag, route, stap)
);

-- Rechten --------------------------------------------------------------------------------------------------------
alter table public.delen_bijdragen enable row level security;
alter table public.delen_toestemmingen enable row level security;
alter table public.delen_meldingen enable row level security;
alter table public.delen_auditlog enable row level security;
alter table public.delen_meting enable row level security;

-- Supabase geeft nieuwe tabellen standaard ruime rechten. Die halen we weg en we geven alleen terug wat nodig is.
revoke all on public.delen_bijdragen, public.delen_toestemmingen, public.delen_meldingen, public.delen_auditlog, public.delen_meting from anon, authenticated;
grant all on public.delen_bijdragen, public.delen_toestemmingen, public.delen_meldingen, public.delen_auditlog, public.delen_meting to service_role;

grant select (id, slug, soort, thema, titel, tekst, vraag_id, herkomst, kwaliteit, aantal_hielp, aantal_herken, aantal_dank, gepubliceerd_op)
  on public.delen_bijdragen to anon, authenticated;
create policy "Iedereen leest goedgekeurde openbare bijdragen" on public.delen_bijdragen
  for select to anon, authenticated using (status = 'goedgekeurd' and openbaar);

-- Bewaking: regels die ook gelden als er ooit een fout in de app zit -------------------------------------------------
create function public.delen_bewaak() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    if new.status <> 'in_wacht' then raise exception 'Een nieuwe bijdrage begint altijd in de wachtrij'; end if;
    if not (new.openbaar or new.ai_licentie) then raise exception 'Zonder toestemming kan een bijdrage niet worden opgeslagen'; end if;
    return new;
  end if;
  if old.status = 'ingetrokken' and new.status <> 'ingetrokken' then raise exception 'Een ingetrokken bijdrage kan niet terug'; end if;
  if new.openbaar and not old.openbaar then raise exception 'Toestemming voor openbaar tonen kan alleen de deler geven'; end if;
  if new.ai_licentie and not old.ai_licentie then raise exception 'Toestemming voor de AI-licentie kan alleen de deler geven'; end if;
  return new;
end $$;
create trigger delen_bewaak before insert or update on public.delen_bijdragen for each row execute function public.delen_bewaak();

create function public.delen_auditlog_vast() returns trigger language plpgsql set search_path = '' as $$
begin
  raise exception 'Het auditlog kan niet worden aangepast';
end $$;
create trigger delen_auditlog_vast before update or delete on public.delen_auditlog for each row execute function public.delen_auditlog_vast();

-- Functies (alleen voor de service role) ------------------------------------------------------------------------------

-- Nieuwe bijdrage met toestemmingen, in één transactie. De status is altijd in_wacht.
create function public.delen_inzenden(p jsonb) returns uuid language plpgsql set search_path = '' as $$
declare
  v_id uuid;
  v_vraag uuid := nullif(p->>'vraag_id', '')::uuid;
begin
  if p->>'soort' = 'antwoord' and not exists (
    select 1 from public.delen_bijdragen where id = v_vraag and soort = 'vraag' and status = 'goedgekeurd' and openbaar
  ) then raise exception 'vraag_niet_gevonden'; end if;

  insert into public.delen_bijdragen (slug, soort, thema, titel, tekst, vraag_id, herkomst, openbaar, ai_licentie, kwaliteit, moderatie, signalen, code_hash, voorwaarden_versie)
  values (
    p->>'slug', p->>'soort', p->>'thema', p->>'titel', p->>'tekst', v_vraag, coalesce(p->>'herkomst', 'bezoeker'),
    coalesce((p->>'openbaar')::boolean, false), coalesce((p->>'ai_licentie')::boolean, false),
    coalesce((p->>'kwaliteit')::smallint, 0::smallint), coalesce(p->>'moderatie', 'niet_gecontroleerd'),
    coalesce(array(select jsonb_array_elements_text(p->'signalen')), '{}'), p->>'code_hash', p->>'voorwaarden_versie'
  ) returning id into v_id;

  insert into public.delen_toestemmingen (bijdrage_id, soort, gegeven, versie) values
    (v_id, 'openbaar', coalesce((p->>'openbaar')::boolean, false), p->>'openbaar_versie'),
    (v_id, 'ai_licentie', coalesce((p->>'ai_licentie')::boolean, false), p->>'ai_licentie_versie');
  return v_id;
end $$;

-- Wat de deler zelf kan met de intrekcode. p_id null = alle bijdragen met deze code. Geeft de geraakte pagina's terug.
create function public.delen_wijzig_eigen(p_code_hash text, p_id uuid, p_actie text)
returns table (slug text, thema text, vraag_id uuid) language plpgsql set search_path = '' as $$
declare r record;
begin
  if p_actie not in ('intrekken','ai_uit','openbaar_uit') then raise exception 'onbekende_actie'; end if;
  if p_code_hash is null then return; end if;
  for r in
    select b.* from public.delen_bijdragen b
    where b.code_hash = p_code_hash and (p_id is null or b.id = p_id) and b.status <> 'ingetrokken' for update
  loop
    -- Blijft er geen enkele toestemming over, dan hebben we geen reden meer om de tekst te bewaren.
    if p_actie = 'intrekken'
       or (p_actie = 'ai_uit' and not r.openbaar)
       or (p_actie = 'openbaar_uit' and not r.ai_licentie) then
      insert into public.delen_toestemmingen (bijdrage_id, soort, gegeven, versie)
        select r.id, x.soort, false, 'ingetrokken'
        from (values ('openbaar', r.openbaar), ('ai_licentie', r.ai_licentie)) as x(soort, stond_aan) where x.stond_aan;
      update public.delen_bijdragen b set status = 'ingetrokken', titel = '', tekst = '', slug = null, openbaar = false, ai_licentie = false,
        signalen = '{}', reden = null, ingetrokken_op = now() where b.id = r.id;
      insert into public.delen_auditlog (actor, actie, bijdrage_id) values ('deler', 'ingetrokken', r.id);
    elsif p_actie = 'ai_uit' and r.ai_licentie then
      update public.delen_bijdragen b set ai_licentie = false where b.id = r.id;
      insert into public.delen_toestemmingen (bijdrage_id, soort, gegeven, versie) values (r.id, 'ai_licentie', false, 'ingetrokken');
      insert into public.delen_auditlog (actor, actie, bijdrage_id) values ('deler', 'ai_toestemming_ingetrokken', r.id);
    elsif p_actie = 'openbaar_uit' and r.openbaar then
      update public.delen_bijdragen b set openbaar = false where b.id = r.id;
      insert into public.delen_toestemmingen (bijdrage_id, soort, gegeven, versie) values (r.id, 'openbaar', false, 'ingetrokken');
      insert into public.delen_auditlog (actor, actie, bijdrage_id) values ('deler', 'openbaar_ingetrokken', r.id);
    else
      continue;
    end if;
    slug := r.slug; thema := r.thema; vraag_id := r.vraag_id;
    return next;
  end loop;
end $$;

-- Beoordelen door het team, ook in bulk. Ingetrokken bijdragen blijven ingetrokken.
create function public.delen_beoordelen(p_ids uuid[], p_status text, p_reden text, p_actor text)
returns table (slug text, thema text, vraag_id uuid) language plpgsql set search_path = '' as $$
declare r record;
begin
  if p_status not in ('goedgekeurd','afgewezen','in_wacht') then raise exception 'onbekende_status'; end if;
  if coalesce(p_actor, '') = '' then raise exception 'actor_ontbreekt'; end if;
  for r in
    select b.* from public.delen_bijdragen b
    where b.id = any(p_ids) and b.status <> 'ingetrokken' and b.status <> p_status and b.tekst || b.titel <> '' for update
  loop
    update public.delen_bijdragen b set status = p_status, reden = case when p_status = 'afgewezen' then p_reden end, beoordeeld_op = now(),
      gepubliceerd_op = case when p_status = 'goedgekeurd' then coalesce(b.gepubliceerd_op, now()) else b.gepubliceerd_op end
      where b.id = r.id;
    insert into public.delen_auditlog (actor, actie, bijdrage_id, details)
      values (p_actor, p_status, r.id, jsonb_strip_nulls(jsonb_build_object('van', r.status, 'reden', p_reden)));
    slug := r.slug; thema := r.thema; vraag_id := r.vraag_id;
    return next;
  end loop;
end $$;

-- Melding van een lezer. Bij drie open meldingen gaat de bijdrage offline tot iemand van het team heeft gekeken.
create function public.delen_melden(p_id uuid, p_reden text, p_toelichting text) returns integer language plpgsql set search_path = '' as $$
declare v_open integer;
begin
  perform 1 from public.delen_bijdragen where id = p_id and status = 'goedgekeurd' and openbaar for update;
  if not found then return 0; end if;
  insert into public.delen_meldingen (bijdrage_id, reden, toelichting) values (p_id, p_reden, nullif(p_toelichting, ''));
  select count(*) into v_open from public.delen_meldingen where bijdrage_id = p_id and afgehandeld_op is null;
  if v_open >= 3 then
    perform public.delen_beoordelen(array[p_id], 'in_wacht', 'Drie open meldingen', 'systeem');
  end if;
  return v_open;
end $$;

create function public.delen_meldingen_afhandelen(p_bijdrage uuid, p_actor text) returns integer language plpgsql set search_path = '' as $$
declare v_aantal integer;
begin
  update public.delen_meldingen set afgehandeld_op = now() where bijdrage_id = p_bijdrage and afgehandeld_op is null;
  get diagnostics v_aantal = row_count;
  if v_aantal > 0 then
    insert into public.delen_auditlog (actor, actie, bijdrage_id, details) values (p_actor, 'meldingen_afgehandeld', p_bijdrage, jsonb_build_object('aantal', v_aantal));
  end if;
  return v_aantal;
end $$;

create function public.delen_tel(p_route text, p_stap text) returns void language sql set search_path = '' as $$
  insert into public.delen_meting (dag, route, stap, aantal) values ((now() at time zone 'Europe/Amsterdam')::date, p_route, p_stap, 1)
  on conflict (dag, route, stap) do update set aantal = public.delen_meting.aantal + 1;
$$;

-- Dagelijks opruimen: afgewezen teksten na 30 dagen leeg, toelichtingen bij afgehandelde meldingen na 90 dagen weg.
create function public.delen_opruimen() returns jsonb language plpgsql set search_path = '' as $$
declare v_teksten integer; v_meldingen integer;
begin
  update public.delen_bijdragen set titel = '', tekst = '', slug = null, signalen = '{}'
    where status = 'afgewezen' and tekst || titel <> '' and beoordeeld_op < now() - interval '30 days';
  get diagnostics v_teksten = row_count;
  update public.delen_meldingen set toelichting = null where toelichting is not null and afgehandeld_op < now() - interval '90 days';
  get diagnostics v_meldingen = row_count;
  return jsonb_build_object('afgewezen_gewist', v_teksten, 'toelichtingen_gewist', v_meldingen);
end $$;

revoke execute on function public.delen_inzenden(jsonb), public.delen_wijzig_eigen(text, uuid, text), public.delen_beoordelen(uuid[], text, text, text),
  public.delen_melden(uuid, text, text), public.delen_meldingen_afhandelen(uuid, text), public.delen_tel(text, text), public.delen_opruimen(),
  public.delen_bewaak(), public.delen_auditlog_vast() from public, anon, authenticated;
grant execute on function public.delen_inzenden(jsonb), public.delen_wijzig_eigen(text, uuid, text), public.delen_beoordelen(uuid[], text, text, text),
  public.delen_melden(uuid, text, text), public.delen_meldingen_afhandelen(uuid, text), public.delen_tel(text, text), public.delen_opruimen() to service_role;
