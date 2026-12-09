select user_id, array_agg(role order by role) as roles, count(distinct role) as role_count
from public.company_members
where role in ('owner','detailer','master')
group by user_id
having count(distinct role) > 1
order by role_count desc, user_id;
