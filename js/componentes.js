/**
 * Pedaços de HTML reaproveitados pelas páginas.
 * Todo texto vindo dos dados passa por escapar() ou destacar().
 */

const ICONES = {
  duvida:
    '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.8M12 16.8v.1"/>',
  produto: '<path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6"/>',
  seguradora: '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/>',
  glossario: '<path d="M4 5h7v15H4zM13 5h7v15h-7z"/>',
  seta: '<path d="M6 9l6 6 6-6"/>',
};

const escapar = (texto) => String(texto ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const icone = (nome) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`;

const foto = (nome) => `<img src="img/fotos/${nome}.webp" alt="" decoding="sync">`;

const formatarPsr = (psr) => `${String(psr).replace('.', ',')}%`;

/** Marca na resposta as palavras que a pessoa buscou. */
function destacar(texto, termos = []) {
  const original = String(texto);
  const uteis = termos.filter((termo) => termo.length > 2);
  if (!uteis.length) return escapar(original);

  // Uma letra normalizada para cada letra original, para manter as posições.
  const simples = [...original].map((letra) => (normalizar(letra) || ' ')[0]).join('');
  if (simples.length !== original.length) return escapar(original);

  const padrao = new RegExp(`(?<![a-z0-9])(${uteis.join('|')})[a-z0-9]*`, 'g');
  let html = '';
  let posicao = 0;
  for (const achado of simples.matchAll(padrao)) {
    const fim = achado.index + achado[0].length;
    html += escapar(original.slice(posicao, achado.index));
    html += `<mark>${escapar(original.slice(achado.index, fim))}</mark>`;
    posicao = fim;
  }
  return html + escapar(original.slice(posicao));
}

/** Botão de filtro. `acao` é uma chave de ACOES, em app.js. */
const filtro = ({ acao, valor, texto, ativo, desativado = false }) =>
  `<button class="filtro" data-acao="${acao}" data-valor="${escapar(valor)}" aria-pressed="${ativo}"${desativado ? ' disabled' : ''}>${texto}</button>`;

const botaoCopiar = (rotulo, texto) =>
  `<button class="botao" data-acao="copiar" data-valor="${escapar(texto)}">${rotulo}</button>`;

/** Faixa com foto no topo das páginas internas. */
const faixa = ({ imagem, titulo, texto, voltar = '' }) => `
  <div class="faixa">
    ${foto(imagem)}
    <div class="container">
      ${voltar}
      <h2>${titulo}</h2>
      <p>${texto}</p>
    </div>
  </div>`;

const avisoPsr = () => `
  <div class="aviso-psr"><b>O que é PSR?</b> É o programa em que o governo federal paga uma parte do seguro rural do produtor. A porcentagem ao lado de cada seguradora é a fatia dela nesse programa em 2024. <b>Não é o desconto do cliente.</b></div>`;

const mensagemCliente = (mensagem) => `
  <h3 class="mensagem-titulo">Resumo para mandar ao cliente</h3>
  <div class="mensagem" tabindex="0" role="region" aria-label="Texto do resumo">${escapar(mensagem).replace(/\*([^*\n]+)\*/g, '<b>$1</b>')}</div>
  ${botaoCopiar('Copiar para o WhatsApp', mensagem)}`;

let totalDeItens = 0;

/** Item que abre e fecha ao toque. */
function itemExpansivel({ nomeDoIcone, titulo, subtitulo, conteudo, aberto }) {
  totalDeItens += 1;
  const id = `painel-${totalDeItens}`;
  return `
    <div class="item${aberto ? ' aberto' : ''}">
      <button class="item-cabecalho" data-acao="alternar-item" aria-expanded="${Boolean(aberto)}" aria-controls="${id}">
        <span class="item-icone">${icone(nomeDoIcone)}</span>
        <span class="item-titulo">${titulo}<small>${subtitulo}</small></span>
        <span class="item-seta">${icone('seta')}</span>
      </button>
      <div class="item-painel" id="${id}"><div><div class="item-conteudo">${conteudo}</div></div></div>
    </div>`;
}

const itemDuvida = (duvida, aberto, termos) =>
  itemExpansivel({
    nomeDoIcone: 'duvida',
    titulo: destacar(duvida.pergunta, termos),
    subtitulo: escapar(duvida.tema),
    conteudo: `<p>${destacar(duvida.resposta, termos)}</p>${duvida.mensagem ? mensagemCliente(duvida.mensagem) : ''}`,
    aberto,
  });

/** Campos do produto, na ordem em que aparecem na ficha e no comparador. */
const CAMPOS_DO_PRODUTO = [
  ['O que cobre', 'cobre'],
  ['Adicionais', 'adicionais'],
  ['Não cobre', 'naoCobre'],
  ['Rateio', 'rateio'],
  ['Seca', 'seca'],
  ['Início ou carência', 'carencia'],
  ['Cálculo', 'calculo'],
  ['Pagamento', 'pagamento'],
];

function itemProduto(produto, aberto, termos) {
  const ficha = CAMPOS_DO_PRODUTO.filter(([, campo]) => produto[campo])
    .map(([rotulo, campo]) => `<dt>${rotulo}</dt><dd>${destacar(produto[campo], termos)}</dd>`)
    .join('');
  const atencao = produto.atencao.map((texto) => `<li>${destacar(texto, termos)}</li>`).join('');

  return itemExpansivel({
    nomeDoIcone: 'produto',
    titulo: destacar(`${produto.seguradora} · ${produto.nome}`, termos),
    subtitulo: escapar(`${TIPOS_DE_PRODUTO[produto.tipo]} · ${produto.versao}`),
    conteudo: `
      <dl class="ficha">${ficha}</dl>
      <div class="atencao"><b>Atenção</b><ul>${atencao}</ul></div>
      <div class="fonte">
        <span>Leitura: ${escapar(produto.leitura)}</span>
        <a class="link" href="${escapar(produto.documento)}" target="_blank" rel="noopener">Abrir documento</a>
      </div>`,
    aberto,
  });
}

const itemSeguradora = (seguradora, aberto, termos) =>
  itemExpansivel({
    nomeDoIcone: 'seguradora',
    titulo: destacar(seguradora.nome, termos),
    subtitulo: 'Seguradora',
    conteudo: `
      <p>${destacar(seguradora.resumo, termos)}</p>
      <p class="regiao"><b>Região:</b> ${destacar(seguradora.regiao, termos)}</p>
      <button class="link" data-acao="abrir-seguradora" data-valor="${escapar(seguradora.nome)}">Ver produtos da ${escapar(seguradora.nome)}</button>`,
    aberto,
  });

const itemGlossario = (verbete, aberto, termos) =>
  itemExpansivel({
    nomeDoIcone: 'glossario',
    titulo: destacar(verbete.termo, termos),
    subtitulo: 'Glossário',
    conteudo: `<p>${destacar(verbete.significado, termos)}</p>`,
    aberto,
  });

const ITEM_POR_TIPO = {
  duvida: itemDuvida,
  produto: itemProduto,
  seguradora: itemSeguradora,
  glossario: itemGlossario,
};
