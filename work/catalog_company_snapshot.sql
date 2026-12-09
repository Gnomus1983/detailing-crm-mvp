select
  slug,
  name,
  business_type,
  contact_phone,
  contact_email,
  city,
  description
from public.companies
where slug in (
  'cleanline',
  'detail-brothers',
  'fast-lane-wash',
  'garage-24',
  'aqua-pro',
  'studio-glanz',
  'boxberg',
  'shine-lab',
  'north-bay-detailing-live-888743',
  'detail-crm-demo'
)
order by slug;
