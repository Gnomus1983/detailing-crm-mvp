select
  l.id,
  c.name as company_name,
  c.slug as company_slug,
  cl.name as client_name,
  l.comment,
  l.created_at
from public.leads l
join public.clients cl on cl.id = l.client_id
join public.companies c on c.id = l.company_id
where
  (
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
  )
order by l.created_at desc;
