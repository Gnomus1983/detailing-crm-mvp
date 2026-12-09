select
  c.id as client_id,
  c.name as client_name,
  c.phone,
  c.email,
  c.created_at as client_created_at,
  l.id as lead_id,
  l.source,
  l.comment,
  l.preferred_time,
  l.created_at as lead_created_at
from public.clients c
join public.companies co on co.id = c.company_id
left join lateral (
  select l.*
  from public.leads l
  where l.client_id = c.id
  order by l.created_at desc
  limit 1
) l on true
where co.slug = 'detail-crm-demo'
  and c.name = 'Demo Owner'
order by c.created_at desc;
