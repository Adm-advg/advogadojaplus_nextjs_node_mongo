-- Fase 04. Existing data, revisions and members are preserved.
begin;
create table if not exists public.aj_publication (
 domain text not null check (domain in ('roadmap','engineering')),
 document_key text not null,
 primary key(domain,document_key),
 foreign key(domain,document_key) references public.aj_documents(domain,document_key) on delete cascade
);
alter table public.aj_publication enable row level security;
revoke all on public.aj_publication from public,anon,authenticated;
grant all on public.aj_publication to service_role;
create or replace function public.aj_is_published(p_domain text,p_key text)
returns boolean language sql stable security definer set search_path='' as $$
 select p_domain in ('roadmap','engineering') and exists(select 1 from public.aj_publication where domain=p_domain and document_key=p_key)
$$;
revoke all on function public.aj_is_published(text,text) from public,anon,authenticated;
grant execute on function public.aj_is_published(text,text) to anon,authenticated,service_role;
-- Only Roadmap is read directly in the browser. Engineering uses its own server.
grant select on public.aj_documents to anon;
drop policy if exists aj_public_roadmap on public.aj_documents;
create policy aj_public_roadmap on public.aj_documents for select to anon,authenticated
 using (domain='roadmap' and public.aj_is_published(domain,document_key));
commit;
