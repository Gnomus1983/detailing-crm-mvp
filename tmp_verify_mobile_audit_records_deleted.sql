select 'clients' as table_name, id::text
from public.clients
where id = 'f0ce7530-cfcf-4bc4-a777-f87c75721e07'

union all

select 'leads' as table_name, id::text
from public.leads
where id = '1ad9959c-28b4-45a9-adca-3644cb9c5832'

union all

select 'lead_events' as table_name, id::text
from public.lead_events
where id in (
  '2054389b-04a6-4c07-a1be-a364e6f85493',
  '56bdb6a4-cf51-447f-9776-a7dee2f11b02'
);
