-- Requer migration 003. A RPC pública da análise omite history.
-- Execute SOMENTE após conferir que o conteúdo atual e futuras edições são publicáveis.
-- Este comando torna as fontes indicadas legíveis sem login. Não publica o Mock nem históricos.
-- Revogue a publicação antes de adicionar informação privada ao documento.
insert into public.aj_publication(domain,document_key)
select domain,document_key from public.aj_documents
where (domain='roadmap' and document_key='project')
   or (domain='engineering' and document_key in ('analise_requisitos','contrato_aplicacao','documentos_telas','sql_nosql','telas_e_dados','editor_documentacao'))
on conflict do nothing;
-- Para voltar a restringir a leitura: delete from public.aj_publication where domain in ('roadmap','engineering');
