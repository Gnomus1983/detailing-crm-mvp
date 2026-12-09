begin;

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
), target_requests as (
  select id from public.platform_demo_requests
  where company_name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
  or connected_company_id in (select id from target_companies)
)
delete from public.platform_demo_requests
where id in (select id from target_requests);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.company_subscription_events
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.attachments
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.lead_events
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.leads
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.clients
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.services
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.company_members
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.company_subscriptions
where company_id in (select id from target_companies);

with target_companies as (
  select id from public.companies
  where name in (
    'Reuse Auth Flow 1783082792553',
    'Creator QA 1782992828921'
  )
)
delete from public.companies
where id in (select id from target_companies);

commit;
