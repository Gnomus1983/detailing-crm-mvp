select
  c.id,
  c.name as client_name,
  co.name as company,
  c.phone,
  c.created_at
from public.clients c
join public.companies co on co.id = c.company_id
where co.slug = 'detail-crm-demo'
  and c.name ilike '%Rate Limit Smoke%'
order by c.created_at desc;
