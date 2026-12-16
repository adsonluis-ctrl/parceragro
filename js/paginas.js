/**
 * Páginas do site. Cada função lê o estado e devolve o HTML da sua seção.
 */

const LIMITE_DE_RESULTADOS = 20;
const DUVIDAS_NA_ENTRADA = 10;
const MAXIMO_NO_COMPARADOR = 3;

/** Produtos que já aparecem escolhidos em cada tipo do comparador. */
const COMPARACAO_INICIAL = {
  maquinas: ['Sompo', 'Allianz', 'Tokio Marine'],
  safra: ['Allianz', 'Mapfre', 'Sompo'],
  frutas: ['Essor', 'Sancor'],
  pecuario: ['Allianz', 'Mapfre', 'Swiss Re'],
};

const produtosIniciais = (tipo) =>
  COMPARACAO_INICIAL[tipo]
    .map((nome) => PRODUTOS.findIndex((p) => p.tipo === tipo && p.seguradora === nome))
    .filter((indice) => indice >= 0);

/** Tudo o que muda enquanto a pessoa usa o site. */
const estado = {
  pergunta: '',
  filtroDaBusca: 'todos',
  tema: 'Todas',
  mostrarTodasAsDuvidas: false,
  caso: 0,
  tipoComparado: 'maquinas',
  produtosComparados: produtosIniciais('maquinas'),
  seletorAberto: false,
  seguradora: null,
  sinistro: 'lavoura',
};

/* ---------- Início ---------- */

function paginaInicio() {
  return estado.pergunta ? resultadosDaBusca() : entrada();
}

function entrada() {
  const mural = CASOS.map(
    (caso, i) => `
      <button data-acao="abrir-caso" data-valor="${i}">${foto(caso.foto)}<span>${escapar(caso.nome)}</span></button>`,
  ).join('');

  const temas = ['Todas', ...new Set(DUVIDAS.map((d) => d.tema))];
  const doTema = (tema) => DUVIDAS.filter((d) => tema === 'Todas' || d.tema === tema);
  const duvidas = doTema(estado.tema);
  // Se faltarem só uma ou duas para o fim, mostra tudo de uma vez.
  const cortar = !estado.mostrarTodasAsDuvidas && duvidas.length > DUVIDAS_NA_ENTRADA + 2;
  const visiveis = cortar ? duvidas.slice(0, DUVIDAS_NA_ENTRADA) : duvidas;

  return `
    <h2 class="titulo">O que o cliente <b>quer proteger?</b></h2>
    <p class="subtitulo">Toque na foto para ver onde cotar e o que perguntar.</p>
    <div class="mural">${mural}</div>

    <div class="duvidas">
      <div class="duvidas-lateral">
        <h2 class="titulo">Dúvidas <b>mais comuns.</b></h2>
        <p class="subtitulo">${DUVIDAS.length} respostas prontas para o atendimento.</p>
        <div class="temas">
          ${temas
            .map(
              (tema) =>
                `<button data-acao="filtrar-tema" data-valor="${escapar(tema)}" aria-pressed="${tema === estado.tema}">${escapar(tema)}<i>${doTema(tema).length}</i></button>`,
            )
            .join('')}
        </div>
      </div>
      <div class="lista">
        ${visiveis.map((duvida, i) => itemDuvida(duvida, i === 0)).join('')}
        ${cortar ? `<button class="ver-mais" data-acao="ver-todas-as-duvidas">Ver as ${duvidas.length} dúvidas</button>` : ''}
      </div>
    </div>`;
}

const FILTROS_DA_BUSCA = {
  todos: 'Tudo',
  duvida: 'Dúvidas',
  produto: 'Produtos',
  seguradora: 'Seguradoras',
  glossario: 'Glossário',
};

function resultadosDaBusca() {
  const { pergunta } = estado;
  const achados = buscar(pergunta);
  if (!achados.length) return buscaVazia(pergunta);

  const doTipo = (tipo) => achados.filter((a) => tipo === 'todos' || a.tipo === tipo);
  if (!doTipo(estado.filtroDaBusca).length) estado.filtroDaBusca = 'todos';

  const visiveis = doTipo(estado.filtroDaBusca).slice(0, LIMITE_DE_RESULTADOS);
  const termos = extrairTermos(pergunta);
  const total = `${achados.length} ${achados.length === 1 ? 'resultado' : 'resultados'}`;
  const parcial =
    estado.filtroDaBusca === 'todos' && achados.length > visiveis.length
      ? `, mostrando os ${visiveis.length} mais próximos`
      : '';

  const filtros = Object.entries(FILTROS_DA_BUSCA)
    .map(([tipo, nome]) => {
      const quantidade = doTipo(tipo).length;
      return filtro({
        acao: 'filtrar-busca',
        valor: tipo,
        texto: `${nome} ${quantidade}`,
        ativo: tipo === estado.filtroDaBusca,
        desativado: !quantidade,
      });
    })
    .join('');

  return `
    <div class="coluna-leitura">
      <h2 class="titulo">Resultados para <b>${escapar(pergunta)}</b></h2>
      <p class="subtitulo" role="status">${total}${parcial}.</p>
      <div class="filtros">${filtros}</div>
      <div class="lista">
        ${visiveis.map((achado, i) => ITEM_POR_TIPO[achado.tipo](achado.item, i === 0, termos)).join('')}
      </div>
    </div>`;
}

const buscaVazia = (pergunta) => `
  <div class="coluna-leitura">
    <div class="cartao vazio">
      <h2 class="titulo">Não achei <b>essa resposta.</b></h2>
      <p>Tente uma palavra mais simples, como “trator”, “geada” ou o nome da seguradora. Se for dúvida nova, copie a pergunta e mande para o Claude incluir aqui.</p>
      ${botaoCopiar('Copiar pergunta', `Dúvida sobre seguro agro para incluir no meu ambiente: ${pergunta}`)}
    </div>
  </div>`;

/* ---------- Onde cotar ---------- */

function paginaCotar() {
  const caso = CASOS[estado.caso];
  const perguntas = PERGUNTAS_PARA_COTAR[caso.perguntas];
  const textoDasPerguntas = [
    'Para cotar o seguro, preciso destas informações:\n',
    ...perguntas.map((pergunta, i) => `${i + 1}. ${pergunta}`),
  ].join('\n');

  const opcoes = CASOS.map(
    (opcao, i) => `
      <button data-acao="escolher-caso" data-valor="${i}" aria-pressed="${i === estado.caso}">${foto(opcao.foto)}<span>${escapar(opcao.nome)}</span></button>`,
  ).join('');

  const seguradoras = caso.seguradoras
    .map((nome) => {
      const { psr } = SEGURADORAS.find((s) => s.nome === nome);
      return `
        <li>
          <button data-acao="abrir-seguradora" data-valor="${escapar(nome)}">
            <b>${escapar(nome)}</b><span>${psr ? `${formatarPsr(psr)} do PSR` : 'Ver produtos'}</span>
          </button>
        </li>`;
    })
    .join('');

  return `
    <h2 class="titulo">O que o cliente <b>quer proteger?</b></h2>
    <div class="opcoes">${opcoes}</div>

    <div class="destaque">
      <div><h3>${escapar(caso.nome)}</h3><p>${escapar(caso.aviso)}</p></div>
      ${foto(caso.foto)}
    </div>

    <div class="caso">
      <div class="cartao">
        <h3>Onde cotar</h3>
        <ol class="onde-cotar">${seguradoras}</ol>
        <p class="observacao">A ordem é ponto de partida, pelos produtos encontrados e pelo volume no PSR. Não compara preço nem aceitação.</p>
        ${avisoPsr()}
      </div>
      <div class="cartao">
        <h3>O que perguntar</h3>
        <ul class="perguntas">
          ${perguntas.map((pergunta) => `<li><label><input type="checkbox"><span>${escapar(pergunta)}</span></label></li>`).join('')}
        </ul>
        ${botaoCopiar('Copiar para o WhatsApp', textoDasPerguntas)}
      </div>
      ${caso.mensagem ? `<div class="cartao caso-mensagem">${mensagemCliente(caso.mensagem)}</div>` : ''}
    </div>`;
}

/* ---------- Comparar ---------- */

function paginaComparar() {
  const escolhidos = estado.produtosComparados.map((indice) => PRODUTOS[indice]);

  const tipos = Object.keys(COMPARACAO_INICIAL)
    .map((tipo) =>
      filtro({
        acao: 'comparar-tipo',
        valor: tipo,
        texto: TIPOS_DE_PRODUTO[tipo],
        ativo: tipo === estado.tipoComparado,
      }),
    )
    .join('');

  const opcoes = PRODUTOS.map((produto, indice) =>
    produto.tipo === estado.tipoComparado
      ? filtro({
          acao: 'comparar-produto',
          valor: indice,
          texto: escapar(`${produto.seguradora} · ${produto.nome}`),
          ativo: estado.produtosComparados.includes(indice),
        })
      : '',
  ).join('');

  const nomes = escolhidos.map((p) => escapar(p.seguradora)).join(', ');

  return `
    ${faixa({
      imagem: 'trator',
      titulo: 'Compare até <b>três produtos.</b>',
      texto:
        'Escolha o tipo de seguro e depois os produtos. O quarto escolhido entra no lugar do primeiro.',
    })}
    <div class="filtros">${tipos}</div>
    <details class="seletor"${estado.seletorAberto || !escolhidos.length ? ' open' : ''}>
      <summary>
        <span><b>${nomes || 'Nenhum produto escolhido'}</b><small>${escolhidos.length} de ${MAXIMO_NO_COMPARADOR} escolhidos</small></span>
      </summary>
      <div class="seletor-opcoes">${opcoes}</div>
    </details>
    ${escolhidos.length ? tabelaComparativa(escolhidos) : '<div class="cartao vazio"><p>Escolha ao menos um produto acima.</p></div>'}`;
}

function tabelaComparativa(produtos) {
  const cabecalho = produtos
    .map(
      (p) =>
        `<th scope="col">${escapar(p.seguradora)}<small>${escapar(`${p.nome} · ${p.versao}`)}</small></th>`,
    )
    .join('');

  const linha = (rotulo, conteudo) => `
    <tr>
      <th scope="row">${rotulo}</th>
      ${produtos.map((p) => `<td data-seguradora="${escapar(p.seguradora)}">${conteudo(p)}</td>`).join('')}
    </tr>`;

  const linhas = CAMPOS_DO_PRODUTO.filter(([, campo]) => produtos.some((p) => p[campo])).map(
    ([rotulo, campo]) => linha(rotulo, (p) => escapar(p[campo] || 'Não informado')),
  );
  const atencao = linha(
    'Atenção',
    (p) => `<ul>${p.atencao.map((texto) => `<li>${escapar(texto)}</li>`).join('')}</ul>`,
  );

  return `
    <div class="tabela-area" tabindex="0" role="region" aria-label="Comparação">
      <table class="tabela">
        <thead><tr><th scope="col"><span hidden>Item</span></th>${cabecalho}</tr></thead>
        <tbody>${linhas.join('')}${atencao}</tbody>
      </table>
    </div>`;
}

/* ---------- Seguradoras ---------- */

function paginaSeguradoras() {
  return estado.seguradora ? detalheDaSeguradora(estado.seguradora) : listaDeSeguradoras();
}

function listaDeSeguradoras() {
  const maiorFatia = Math.max(...SEGURADORAS.map((s) => s.psr ?? 0));

  const fatia = ({ psr }) =>
    psr === null
      ? 'Não aparece no PSR de 2024'
      : `<span><b>${psr ? formatarPsr(psr) : 'Menos de 0,1%'}</b> do PSR</span>
         <span class="barra"><i style="width:${(psr / maiorFatia) * 100}%"></i></span>`;

  const cartoes = SEGURADORAS.map(
    (s) => `
      <button class="seguradora" data-acao="abrir-seguradora" data-valor="${escapar(s.nome)}">
        <h3>${escapar(s.nome)}</h3>
        <p>${escapar(s.resumo)}</p>
        <span class="fatia">${fatia(s)}</span>
      </button>`,
  ).join('');

  return `
    ${faixa({
      imagem: 'soja',
      titulo: `As ${SEGURADORAS.length} seguradoras <b>da sua carteira.</b>`,
      texto: 'Toque em uma para ver os produtos e os documentos.',
    })}
    ${avisoPsr()}
    <div class="seguradoras">${cartoes}</div>`;
}

function detalheDaSeguradora(nome) {
  const seguradora = SEGURADORAS.find((s) => s.nome === nome);
  const produtos = PRODUTOS.filter((p) => p.seguradora === nome);

  return `
    ${faixa({
      imagem: 'soja',
      titulo: `<b>${escapar(nome)}</b>`,
      texto: `${escapar(seguradora.resumo)} Região: ${escapar(seguradora.regiao)}`,
      voltar:
        '<button class="voltar" data-acao="voltar-seguradoras">Voltar para todas as seguradoras</button>',
    })}
    <div class="coluna-leitura">
      ${
        produtos.length
          ? `<div class="lista">${produtos.map((produto, i) => itemProduto(produto, i === 0)).join('')}</div>`
          : '<div class="cartao vazio"><p>Nenhuma condição geral catalogada.</p></div>'
      }
    </div>`;
}

/* ---------- Sinistro ---------- */

const TIPOS_DE_SINISTRO = {
  lavoura: { nome: 'Lavoura', foto: 'milho', mensagem: 'Sinistro na lavoura' },
  maquina: {
    nome: 'Máquina ou benfeitoria',
    foto: 'colheita',
    mensagem: 'Sinistro na máquina ou benfeitoria',
  },
};

function paginaSinistro() {
  const tipo = TIPOS_DE_SINISTRO[estado.sinistro];
  const passos = SINISTRO[estado.sinistro];
  const textoDosPassos = [
    `${tipo.mensagem}: o que fazer\n`,
    ...passos.map((passo, i) => `${i + 1}. ${passo.titulo}. ${passo.texto}`),
  ].join('\n');

  return `
    ${faixa({
      imagem: tipo.foto,
      titulo: 'Deu sinistro. <b>O que fazer agora.</b>',
      texto:
        'Os erros que mais tiram o direito à indenização são avisar tarde, colher antes da vistoria e consertar sem autorização.',
    })}
    <div class="filtros">
      ${Object.entries(TIPOS_DE_SINISTRO)
        .map(([chave, { nome }]) =>
          filtro({
            acao: 'escolher-sinistro',
            valor: chave,
            texto: nome,
            ativo: chave === estado.sinistro,
          }),
        )
        .join('')}
    </div>
    <ol class="passos">
      ${passos
        .map(
          (passo, i) => `
            <li><i>${i + 1}</i><div><b>${escapar(passo.titulo)}</b><p>${escapar(passo.texto)}</p></div></li>`,
        )
        .join('')}
    </ol>
    ${botaoCopiar('Copiar passo a passo para o cliente', textoDosPassos)}`;
}

/* ---------- Glossário ---------- */

const paginaGlossario = () => `
  ${faixa({
    imagem: 'graos',
    titulo: 'Glossário <b>do agro.</b>',
    texto: `${GLOSSARIO.length} termos que aparecem nas apólices e nas condições gerais.`,
  })}
  <div class="cartao cartao-glossario">
    <dl class="glossario">
      ${GLOSSARIO.map((g) => `<div><dt>${escapar(g.termo)}</dt><dd>${escapar(g.significado)}</dd></div>`).join('')}
    </dl>
  </div>`;

/** Endereço (#nome) e função de cada página. */
const PAGINAS = {
  inicio: paginaInicio,
  cotar: paginaCotar,
  comparar: paginaComparar,
  seguradoras: paginaSeguradoras,
  sinistro: paginaSinistro,
  glossario: paginaGlossario,
};
