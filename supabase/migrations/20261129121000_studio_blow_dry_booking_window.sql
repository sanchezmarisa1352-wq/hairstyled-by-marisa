CREATE OR REPLACE FUNCTION studio_private.service_selection(items jsonb)
 RETURNS TABLE(description text, minutes integer)
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
declare item record;
declare service_row public.lola_services%rowtype;
declare unit_minutes int;
declare includes_appointment boolean := false;
begin
  if coalesce(jsonb_typeof(items), '') <> 'object' or items = '{}'::jsonb
     or (select count(*) from jsonb_object_keys(items)) > 12 then
    raise exception 'Choose up to 12 different services.' using errcode = '22023';
  end if;
  description := '';
  minutes := 0;
  for item in select * from jsonb_each_text(items) order by key loop
    if item.value is null or item.value !~ '^([1-9]|1[0-2])$' then
      raise exception 'Invalid service quantity.' using errcode = '22023';
    end if;
    if (now() at time zone 'America/Los_Angeles')::date < date '2027-05-01'
       and item.key not like 'Wash, Blow Dry & Style — %' then
      raise exception 'Only Wash, Blow Dry & Style is available now. More services are coming May 2027.'
        using errcode = '22023';
    end if;
    select * into service_row from public.lola_services where active and name = item.key;
    if not found then
      raise exception 'A selected service is unavailable.' using errcode = '22023';
    end if;
    unit_minutes := case
      when service_row.category like 'Hair only%' or service_row.pricing_unit like 'Hair from %' then 0
      when service_row.pricing_unit ~ '[0-9]+ min' then substring(service_row.pricing_unit from '([0-9]+) min')::int
      when service_row.name ilike '%consultation%' then 30
      when service_row.name ilike '%color correction%' or service_row.name ilike '%platinum card%' then 240
      when service_row.category in ('Highlights & Blonding','Balayage & Specialty Color') then 180
      when service_row.category = 'All-Over Color' then 120
      when service_row.name like 'Tape-In%' then 120
      when service_row.category = 'Hair Extension Installation' then 60
      when service_row.name like 'Brazilian Blowout%' then 120
      when service_row.category = 'Color Add-Ons' then 30
      else 60
    end;
    includes_appointment := includes_appointment or
      (unit_minutes > 0 and service_row.category <> 'Color Add-Ons');
    minutes := minutes + unit_minutes * item.value::int;
    description := concat_ws(', ', nullif(description,''), item.value || ' × ' || item.key);
  end loop;
  if not includes_appointment or minutes > 480 then
    raise exception 'Choose an appointment service and keep the estimated visit within eight hours.' using errcode = '22023';
  end if;
  return next;
end $function$;
