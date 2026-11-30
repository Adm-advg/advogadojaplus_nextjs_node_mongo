-- Run once in the dedicated homologation project. Re-running is non-destructive.
begin;
create table if not exists public.aj_members (user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.aj_documents (
 domain text not null check (domain in ('mock','engineering','roadmap','portal')),
 document_key text not null check (document_key ~ '^[a-zA-Z0-9_.-]{1,150}$'),
 payload jsonb not null, revision uuid not null default gen_random_uuid(),
 updated_at timestamptz not null default now(), primary key(domain,document_key));
create table if not exists public.aj_document_revisions (
 domain text not null, document_key text not null, revision uuid not null,
 payload jsonb not null, saved_at timestamptz not null default now(),
 primary key(domain,document_key,revision),
 foreign key(domain,document_key) references public.aj_documents(domain,document_key));
alter table public.aj_members enable row level security;
alter table public.aj_documents enable row level security;
alter table public.aj_document_revisions enable row level security;
revoke all on public.aj_members,public.aj_documents,public.aj_document_revisions from anon,authenticated;
grant select on public.aj_members to authenticated;
grant select,insert,update on public.aj_documents to authenticated;
grant select,insert on public.aj_document_revisions to authenticated;
grant all on public.aj_members,public.aj_documents,public.aj_document_revisions to service_role;
drop policy if exists aj_self on public.aj_members;
create policy aj_self on public.aj_members for select to authenticated using (user_id=(select auth.uid()));
drop policy if exists aj_browser_documents on public.aj_documents;
create policy aj_browser_documents on public.aj_documents for all to authenticated
 using (domain in ('roadmap','portal') and exists(select 1 from public.aj_members where user_id=(select auth.uid())))
 with check (domain in ('roadmap','portal') and exists(select 1 from public.aj_members where user_id=(select auth.uid())));
drop policy if exists aj_browser_revisions on public.aj_document_revisions;
create policy aj_browser_revisions on public.aj_document_revisions for select to authenticated
 using (domain in ('roadmap','portal') and exists(select 1 from public.aj_members where user_id=(select auth.uid())));
-- Archive old payload and enforce revision even for direct REST writes.
-- All clients use the RPC; revoke direct update/insert from browser roles and let
-- a narrowly scoped security-definer RPC authorize the domain explicitly.
revoke insert,update on public.aj_documents from authenticated;
revoke insert on public.aj_document_revisions from authenticated;
create or replace function public.aj_save_document(p_domain text,p_key text,p_expected uuid,p_payload jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare oldrow public.aj_documents%rowtype; newrev uuid;
begin
 if coalesce(auth.role(),'') <> 'service_role' and not (
   coalesce(auth.role(),'')='authenticated' and p_domain in ('roadmap','portal')
   and exists(select 1 from public.aj_members where user_id=auth.uid())
 ) then raise insufficient_privilege using message='Acesso negado'; end if;
 if p_domain not in ('mock','engineering','roadmap','portal') or p_key is null or p_key !~ '^[a-zA-Z0-9_.-]{1,150}$' or p_payload is null then raise exception 'Documento inválido'; end if;
 if octet_length(p_payload::text)>33554432 then raise exception 'Documento excede limite'; end if;
 -- Serialize initialization and updates, including missing rows.
 perform pg_advisory_xact_lock(hashtextextended(p_domain||':'||p_key,0));
 select * into oldrow from public.aj_documents where domain=p_domain and document_key=p_key for update;
 if not found then
   if p_expected is not null then raise sqlstate 'PT409' using message='Conflito de revisão'; end if;
   insert into public.aj_documents(domain,document_key,payload) values(p_domain,p_key,p_payload) returning revision into newrev;
 else
   if p_expected is distinct from oldrow.revision then raise sqlstate 'PT409' using message='Conflito de revisão'; end if;
   if p_payload=oldrow.payload then return oldrow.revision; end if;
   insert into public.aj_document_revisions(domain,document_key,revision,payload) values(p_domain,p_key,oldrow.revision,oldrow.payload);
   update public.aj_documents set payload=p_payload, revision=gen_random_uuid(),updated_at=now() where domain=p_domain and document_key=p_key returning revision into newrev;
 end if;
 return newrev;
end $$;
revoke all on function public.aj_save_document(text,text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.aj_save_document(text,text,uuid,jsonb) to authenticated,service_role;
commit;
