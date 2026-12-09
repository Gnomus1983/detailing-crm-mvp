select l.id, c.name as client_name, l.source, l.created_at
from public.leads l
join public.clients c on c.id = l.client_id
where c.name = 'Mobile Audit Check'
order by l.created_at desc
limit 3;
