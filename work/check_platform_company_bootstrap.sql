with target_companies as (
  select id, name, slug, contact_email, status, plan_code, created_at
  from public.companies
  where contact_email = 'platform.ui.create.1782850354776@example.com'
),
service_policies as (
  select policyname, cmd, qual, with_check
  from pg_policies
  where schemaname = 'public'
    and tablename = 'services'
  order by policyname
),
subscriptions as (
  select id, company_id, plan_code, billing_status, created_at
  from public.company_subscriptions
  where company_id in (select id from target_companies)
  order by created_at desc
),
memberships as (
  select id, company_id, user_id, role, is_active, created_at
  from public.company_members
  where company_id in (select id from target_companies)
  order by created_at desc
),
services as (
  select id, company_id, name, is_active, created_at
  from public.services
  where company_id in (select id from target_companies)
  order by created_at desc
)
select json_build_object(
  'service_policies', coalesce((select json_agg(service_policies) from service_policies), '[]'::json),
  'companies', coalesce((select json_agg(target_companies) from target_companies), '[]'::json),
  'subscriptions', coalesce((select json_agg(subscriptions) from subscriptions), '[]'::json),
  'memberships', coalesce((select json_agg(memberships) from memberships), '[]'::json),
  'services', coalesce((select json_agg(services) from services), '[]'::json)
) as result;
