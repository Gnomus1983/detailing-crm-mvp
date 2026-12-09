create or replace function public.can_write_company_data(p_company_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_platform_admin()
    or (
      public.is_company_active(p_company_id)
      and public.company_role(p_company_id) in ('owner', 'manager')
    );
$$;

grant execute on function public.can_write_company_data(uuid) to authenticated;
