create policy "Detailers can update assigned leads"
on public.leads
for update
to authenticated
using (
  public.company_role(leads.company_id) = 'detailer'
  and leads.assigned_to = auth.uid()
)
with check (
  public.company_role(leads.company_id) = 'detailer'
  and leads.assigned_to = auth.uid()
);

create policy "Detailers can create assigned attachments"
on public.attachments
for insert
to authenticated
with check (
  public.company_role(attachments.company_id) = 'detailer'
  and exists (
    select 1
    from public.leads
    where leads.id = attachments.lead_id
      and leads.company_id = attachments.company_id
      and leads.assigned_to = auth.uid()
  )
);

create policy "Detailers can update assigned attachments"
on public.attachments
for update
to authenticated
using (
  public.company_role(attachments.company_id) = 'detailer'
  and exists (
    select 1
    from public.leads
    where leads.id = attachments.lead_id
      and leads.company_id = attachments.company_id
      and leads.assigned_to = auth.uid()
  )
)
with check (
  public.company_role(attachments.company_id) = 'detailer'
  and exists (
    select 1
    from public.leads
    where leads.id = attachments.lead_id
      and leads.company_id = attachments.company_id
      and leads.assigned_to = auth.uid()
  )
);

create policy "Detailers can delete assigned attachments"
on public.attachments
for delete
to authenticated
using (
  public.company_role(attachments.company_id) = 'detailer'
  and exists (
    select 1
    from public.leads
    where leads.id = attachments.lead_id
      and leads.company_id = attachments.company_id
      and leads.assigned_to = auth.uid()
  )
);

create policy "Detailers can manage assigned client attachment objects"
on storage.objects
for all
to authenticated
using (
  bucket_id = 'client-lead-attachments'
  and exists (
    select 1
    from public.attachments a
    join public.leads l on l.id = a.lead_id
    where a.storage_bucket = storage.objects.bucket_id
      and a.storage_object_path = storage.objects.name
      and a.company_id = l.company_id
      and public.company_role(a.company_id) = 'detailer'
      and l.assigned_to = auth.uid()
  )
)
with check (
  bucket_id = 'client-lead-attachments'
  and exists (
    select 1
    from public.attachments a
    join public.leads l on l.id = a.lead_id
    where a.storage_bucket = storage.objects.bucket_id
      and a.storage_object_path = storage.objects.name
      and a.company_id = l.company_id
      and public.company_role(a.company_id) = 'detailer'
      and l.assigned_to = auth.uid()
  )
);
