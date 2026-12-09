alter table public.companies
  add column if not exists city text,
  add column if not exists description text;

update public.companies
set
  city = data.city,
  description = data.description,
  business_type = coalesce(data.business_type, public.companies.business_type),
  contact_phone = coalesce(data.contact_phone, public.companies.contact_phone)
from (
  values
    (
      'cleanline',
      'Кишинёв',
      'Детейлинг-центр в центре Кишинёва с онлайн-записью, полировкой и керамикой.',
      'detailing',
      null
    ),
    (
      'detail-brothers',
      'Кишинёв',
      'Детейлинг-центр на Ботанике: химчистка, защита и выдача машины через клиентскую запись.',
      'detailing',
      null
    ),
    (
      'fast-lane-wash',
      'Кагул',
      'Быстрая автомойка с живой карточкой услуг, онлайн-записью и понятным подтверждением времени.',
      'car_wash',
      null
    ),
    (
      'garage-24',
      'Кишинёв',
      'Сервисная точка для диагностики и шиномонтажа, где клиент может оставить заявку заранее.',
      'tire_service',
      null
    ),
    (
      'aqua-pro',
      'Тирасполь',
      'Автомойка с быстрой записью, понятной ценой и коротким клиентским путём без лишних звонков.',
      'car_wash',
      null
    ),
    (
      'studio-glanz',
      'Кишинёв',
      'Автостудия с оклейкой, тонировкой и детейлинг-услугами в одной карточке центра.',
      'detailing',
      null
    ),
    (
      'boxberg',
      'Кагул',
      'Точка шиномонтажа и сервиса с понятной записью и быстрым приёмом машины в сезон.',
      'tire_service',
      null
    ),
    (
      'shine-lab',
      'Унгены',
      'Детейлинг-студия с фокусом на керамике, полировке и защитных пакетах.',
      'detailing',
      null
    ),
    (
      'north-bay-detailing-live-888743',
      'Кишинёв',
      'Рабочий детейлинг-центр с реальным onboarding-путём: запись, согласование, фото и выдача машины проходят в одном клиентском контуре.',
      'detailing',
      '+37369111022'
    ),
    (
      'detail-crm-demo',
      'Кишинёв',
      'Демо-центр DetailCRM для проверки записи, статусов, фото и клиентского пути на живой витрине.',
      'detailing',
      null
    )
) as data(slug, city, description, business_type, contact_phone)
where public.companies.slug = data.slug;

select
  slug,
  business_type,
  contact_phone,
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
