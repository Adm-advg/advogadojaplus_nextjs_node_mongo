begin;
drop policy if exists aj_public_roadmap on public.aj_documents;
drop policy if exists aj_public_tools on public.aj_documents;
create policy aj_public_tools on public.aj_documents for select to anon, authenticated
 using (domain in ('roadmap','engineering') and (domain,document_key) <> ('engineering','analise_requisitos') and public.aj_is_published(domain,document_key));
create or replace function public.aj_requisitos_demo() returns jsonb
language sql stable security definer set search_path='' as $$
 select jsonb_set(payload,'{history}','[]'::jsonb) from public.aj_documents
 where domain='engineering' and document_key='analise_requisitos'
 and public.aj_is_published(domain,document_key)
$$;
revoke all on function public.aj_requisitos_demo() from public;
grant execute on function public.aj_requisitos_demo() to anon,authenticated;
drop policy if exists aj_engineering_member on public.aj_documents;
create policy aj_engineering_member on public.aj_documents for select to authenticated
 using (domain='engineering' and exists(select 1 from public.aj_members where user_id=(select auth.uid())));
drop policy if exists aj_engineering_history on public.aj_document_revisions;
create policy aj_engineering_history on public.aj_document_revisions for select to authenticated
 using (domain='engineering' and exists(select 1 from public.aj_members where user_id=(select auth.uid())));
create or replace function public.aj_save_document(p_domain text,p_key text,p_expected uuid,p_payload jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare oldrow public.aj_documents%rowtype; newrev uuid;
begin
 if coalesce(auth.role(),'') <> 'service_role' and not (
   coalesce(auth.role(),'')='authenticated' and (p_domain in ('roadmap','portal') or (p_domain='engineering' and p_key in ('analise_requisitos','contrato_aplicacao','documentos_telas','editor_documentacao','sql_nosql','telas_e_dados')))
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
