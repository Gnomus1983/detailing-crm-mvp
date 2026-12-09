select
  cl.id,
  c.name as company_name,
  c.slug as company_slug,
  cl.name as client_name,
  cl.phone,
  cl.created_at,
  (
    select count(*)
    from public.leads l
    where l.client_id = cl.id
  ) as lead_count
from public.clients cl
join public.companies c on c.id = cl.company_id
where
  cl.name ~* 'rate\s*limit\s*smoke'
  or lower(cl.name) in (
    'gfb',
    'dzbvfdb',
    'dfgd',
    'jkho',
    'lkijpo',
    'jkho lkijpo',
    'public fix 590081'
  )
  or (
    cl.name ~ '^[A-Za-zА-Яа-я]{3,8}$'
    and lower(cl.name) not in (
      'юра',
      'юрий',
      'iurie',
      'димитрий',
      'дмитрий',
      'артем',
      'артём',
      'mihai',
      'andrei',
      'андрей'
    )
    and lower(cl.name) not like 'test%'
  )
order by cl.created_at desc;
