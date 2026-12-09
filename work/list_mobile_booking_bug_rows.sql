select
  l.id as lead_id,
  c.id as client_id,
  co.name as company_name,
  co.slug as company_slug,
  c.name as client_name,
  l.comment,
  l.created_at
from public.leads l
join public.clients c on c.id = l.client_id
join public.companies co on co.id = l.company_id
where c.name = 'Demo Owner'
   or (
     coalesce(l.comment, '') ilike '%mobile-live-%'
     and coalesce(l.comment, '') ilike '%mobile booking%'
   )
order by l.created_at desc;
