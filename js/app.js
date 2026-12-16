/**
 * Liga tudo: navegação, busca e cliques.
 */

const elemento = (seletor) => document.querySelector(seletor);
const campoBusca = elemento('#campo-busca');
const botaoLimpar = elemento('#limpar-busca');
const aviso = elemento('#aviso');

/* ---------- Navegação ---------- */

const paginaAtual = () => {
  const nome = location.hash.slice(1);
  return nome in PAGINAS ? nome : 'inicio';
};

/** O conteúdo do início fica abaixo da busca, que não é redesenhada. */
const areaDaPagina = (nome) => elemento(nome === 'inicio' ? '#conteudo-inicio' : `#pagina-${nome}`);

function desenhar(nome = paginaAtual()) {
  areaDaPagina(nome).innerHTML = PAGINAS[nome]();
  if (nome === 'cotar') centralizarCasoEscolhido();
}

function mostrarPagina() {
  const atual = paginaAtual();
  for (const nome of Object.keys(PAGINAS)) {
    elemento(`#pagina-${nome}`).hidden = nome !== atual;
  }
  for (const link of document.querySelectorAll('.menu a')) {
    if (link.hash === `#${atual}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  desenhar(atual);
}

const irAoTopo = () => scrollTo({ top: 0, behavior: 'instant' });

function irPara(nome) {
  if (location.hash === `#${nome}`) mostrarPagina();
  else location.hash = nome;
  irAoTopo();
}

/** Redesenha a página e devolve o foco ao botão que foi tocado. */
function redesenharComFoco(botao) {
  const { acao, valor } = botao.dataset;
  desenhar();
  const novo = document.querySelector(`[data-acao="${acao}"][data-valor="${CSS.escape(valor)}"]`);
  novo?.focus({ preventScroll: true });
}

/** No celular, as opções rolam para o lado: deixa a escolhida à vista. */
function centralizarCasoEscolhido() {
  const lista = elemento('.opcoes');
  const escolhido = lista.children[estado.caso];
  lista.scrollLeft =
    escolhido.offsetLeft - lista.offsetLeft - (lista.clientWidth - escolhido.offsetWidth) / 2;
}

/* ---------- Busca ---------- */

function atualizarBusca() {
  estado.pergunta = campoBusca.value.trim();
  botaoLimpar.hidden = !estado.pergunta;
  elemento('#pagina-inicio').classList.toggle('buscando', Boolean(estado.pergunta));
  desenhar('inicio');
}

function pesquisar(texto) {
  campoBusca.value = texto;
  estado.filtroDaBusca = 'todos';
  atualizarBusca();
}

const rolarAteResultados = () => elemento('#conteudo-inicio').scrollIntoView();

/* ---------- Aviso na tela ---------- */

let tempoDoAviso;

function avisar(texto) {
  aviso.textContent = texto;
  aviso.classList.add('visivel');
  clearTimeout(tempoDoAviso);
  tempoDoAviso = setTimeout(() => aviso.classList.remove('visivel'), 2200);
}

/* ---------- Cliques ---------- */

/** Uma função para cada data-acao do HTML. */
const ACOES = {
  'alternar-item'(botao) {
    const aberto = botao.parentElement.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto);
  },

  'buscar-exemplo'(botao) {
    pesquisar(botao.dataset.valor);
    rolarAteResultados();
  },

  'limpar-busca'() {
    pesquisar('');
    campoBusca.focus();
  },

  'filtrar-busca'(botao) {
    estado.filtroDaBusca = botao.dataset.valor;
    redesenharComFoco(botao);
  },

  'filtrar-tema'(botao) {
    estado.tema = botao.dataset.valor;
    estado.mostrarTodasAsDuvidas = false;
    redesenharComFoco(botao);
  },

  'ver-todas-as-duvidas'() {
    estado.mostrarTodasAsDuvidas = true;
    const posicao = scrollY;
    desenhar();
    scrollTo({ top: posicao, behavior: 'instant' });
    document
      .querySelectorAll('.duvidas .item-cabecalho')
      [DUVIDAS_NA_ENTRADA]?.focus({ preventScroll: true });
  },

  'abrir-caso'(botao) {
    estado.caso = Number(botao.dataset.valor);
    irPara('cotar');
  },

  'escolher-caso'(botao) {
    estado.caso = Number(botao.dataset.valor);
    redesenharComFoco(botao);
  },

  'comparar-tipo'(botao) {
    estado.tipoComparado = botao.dataset.valor;
    estado.produtosComparados = produtosIniciais(estado.tipoComparado);
    estado.seletorAberto = elemento('.seletor').open;
    redesenharComFoco(botao);
  },

  'comparar-produto'(botao) {
    const indice = Number(botao.dataset.valor);
    const escolhidos = estado.produtosComparados;
    estado.produtosComparados = escolhidos.includes(indice)
      ? escolhidos.filter((outro) => outro !== indice)
      : [...escolhidos, indice].slice(-MAXIMO_NO_COMPARADOR);
    estado.seletorAberto = elemento('.seletor').open;
    redesenharComFoco(botao);
  },

  'abrir-seguradora'(botao) {
    estado.seguradora = botao.dataset.valor;
    irPara('seguradoras');
  },

  'voltar-seguradoras'() {
    estado.seguradora = null;
    irPara('seguradoras');
  },

  'escolher-sinistro'(botao) {
    estado.sinistro = botao.dataset.valor;
    redesenharComFoco(botao);
  },

  async copiar(botao) {
    try {
      await navigator.clipboard.writeText(botao.dataset.valor);
      avisar('Copiado');
    } catch {
      avisar('Não consegui copiar. Selecione o texto na tela.');
    }
  },
};

document.addEventListener('click', (evento) => {
  const link = evento.target.closest('.menu a');
  if (link) {
    evento.preventDefault();
    estado.seguradora = null;
    irPara(link.hash.slice(1));
    return;
  }

  const botao = evento.target.closest('[data-acao]');
  if (botao) ACOES[botao.dataset.acao](botao);
});

campoBusca.addEventListener('input', () => {
  estado.filtroDaBusca = 'todos';
  atualizarBusca();
});

campoBusca.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') {
    campoBusca.blur();
    rolarAteResultados();
  }
  if (evento.key === 'Escape') pesquisar('');
});

/** Tecla "/" leva para a busca de qualquer página. */
document.addEventListener('keydown', (evento) => {
  const digitando = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if (evento.key !== '/' || digitando) return;
  evento.preventDefault();
  irPara('inicio');
  mostrarPagina();
  campoBusca.focus();
});

addEventListener('hashchange', mostrarPagina);
mostrarPagina();
