select id, contact_name, email, company_name, status, is_demo, connected_company_id, created_at
from public.platform_demo_requests
order by created_at desc;
