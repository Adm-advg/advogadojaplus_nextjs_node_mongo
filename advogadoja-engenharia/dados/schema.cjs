const ids=['analise_requisitos','contrato_aplicacao','documentos_telas','editor_documentacao','sql_nosql','telas_e_dados'];
const shapes={analise_requisitos:{schema:'string',schemaVersion:'string',records:'array',history:'array'},contrato_aplicacao:{schema:'string',schemaVersion:'string',layouts:'object',pages:'object',components:'object'},documentos_telas:{docs:'object',notes:'object',journeyPresentation:'object'},editor_documentacao:{schema:'string',schemaVersion:'string',title:'string',intro:'string',sections:'array'},sql_nosql:{versao:'number',projeto:'string',tipo:'string',dominios:'array',tabelas:'array',relacoes:'array'},telas_e_dados:{telas:'array'}};
const fail=(status,message)=>Object.assign(new Error(message),{status});
function type(v){return Array.isArray(v)?'array':v===null?'null':typeof v}
function validate(id,d){if(!ids.includes(id))throw fail(404,'Fonte desconhecida');if(type(d)!=='object'||Object.keys(d).length!==Object.keys(shapes[id]).length||Object.entries(shapes[id]).some(([k,t])=>type(d[k])!==t))throw fail(400,'Estrutura incompatível com '+id);if(id==='sql_nosql'&&d.tabelas.some(t=>!Array.isArray(t?.campos)))throw fail(400,'Campos inválidos');if(id==='telas_e_dados'&&d.telas.some(t=>!Array.isArray(t?.itens)))throw fail(400,'Itens inválidos');if(id==='editor_documentacao'){const seen=new Set();function visit(nodes){for(const n of nodes){if (!n || typeof n.id !== 'string' || !n.id || seen.has(n.id))
  throw fail(400, 'ID de seção inválido ou duplicado');
if (typeof n.title !== 'string' || !n.title.trim() || typeof n.content !== 'string' || !Array.isArray(n.children))
  throw fail(400, 'Cada seção precisa de title, content e children válidos');
if (n.visual != null && (typeof n.visual.html !== 'string' || typeof n.visual.css !== 'string'))
  throw fail(400, 'Visual de seção inválido');
seen.add(n.id);
visit(n.children);}}visit(d.sections)}return d}
module.exports={ids,validate};
