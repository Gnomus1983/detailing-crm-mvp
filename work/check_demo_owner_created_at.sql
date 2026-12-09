select
  l.id as lead_id,
  l.created_at as lead_created_at,
  l.client_name as lead_client_name,
  l.comment as lead_comment,
  c.id as client_id,
  c.created_at as client_created_at,
  c.name as client_name,
  c.phone as client_phone,
  co.name as company_name
from public.leads l
left join public.clients c on c.id = l.client_id
left join public.companies co on co.id = l.company_id
where co.slug = 'detail-crm-demo'
  and (
    coalesce(l.client_name, '') ilike '%Demo Owner%'
    or coalesce(c.name, '') ilike '%Demo Owner%'
    or coalesce(l.comment, '') ilike '%mobile-live-%'
  )
order by l.created_at desc;
