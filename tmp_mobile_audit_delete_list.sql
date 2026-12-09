with target_clients as (
  select id, name, phone, email, company_id, created_at, car_make, car_model, car_year
  from public.clients
  where name = 'Mobile Audit Check'
     or (coalesce(car_make,'') = 'AuditCar' and coalesce(car_model,'') = 'MobileCheck')
), target_leads as (
  select l.*
  from public.leads l
  join target_clients c on c.id = l.client_id
), target_attachments as (
  select a.*
  from public.attachments a
  join target_leads l on l.id = a.lead_id
), target_events as (
  select e.*
  from public.lead_events e
  join target_leads l on l.id = e.lead_id
)
select 'clients' as table_name,
       c.id::text as id,
       c.name as primary_label,
       co.name as company_name,
       c.created_at::text as created_at,
       concat_ws(' ', c.car_make, c.car_model, c.car_year::text) as details
from target_clients c
left join public.companies co on co.id = c.company_id
union all
select 'leads' as table_name,
       l.id::text as id,
       c.name as primary_label,
       co.name as company_name,
       l.created_at::text as created_at,
       concat('source=', coalesce(l.source,''), '; status=', coalesce(l.status,''), '; token=', coalesce(l.public_status_token::text,'')) as details
from target_leads l
join public.clients c on c.id = l.client_id
left join public.companies co on co.id = l.company_id
union all
select 'lead_events' as table_name,
       e.id::text as id,
       c.name as primary_label,
       co.name as company_name,
       e.created_at::text as created_at,
       concat('type=', coalesce(e.type,''), '; note=', left(coalesce(e.note,''), 90)) as details
from target_events e
join target_leads l on l.id = e.lead_id
join public.clients c on c.id = l.client_id
left join public.companies co on co.id = l.company_id
union all
select 'attachments' as table_name,
       a.id::text as id,
       c.name as primary_label,
       co.name as company_name,
       a.created_at::text as created_at,
       concat('stage=', coalesce(a.photo_stage,''), '; path=', coalesce(a.storage_object_path,'')) as details
from target_attachments a
join target_leads l on l.id = a.lead_id
join public.clients c on c.id = l.client_id
left join public.companies co on co.id = l.company_id
order by table_name, created_at;
