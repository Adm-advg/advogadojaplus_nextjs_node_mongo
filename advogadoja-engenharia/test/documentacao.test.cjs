const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validate } = require('../src/app/lib/persistencia/store.cjs');
const documento = require('../dados/editor_documentacao.json');

test('importação do editor exige seções que o visualizador consegue renderizar', () => {
  const secao = { id: 'teste', title: 'Teste', content: '', children: [] };
  for (const invalida of [
    { ...secao, content: null },
    { ...secao, children: undefined },
    { ...secao, title: ' ' },
    { ...secao, visual: { html: 'teste' } }
  ]) {
    const dados = { ...documento, sections: [{ ...secao, id: 'raiz', children: [invalida] }] };
    assert.throws(() => validate('editor_documentacao', dados), { status: 400 });
  }
  assert.equal(validate('editor_documentacao', documento), documento);
});
