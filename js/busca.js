/**
 * Busca do site: ignora acentos, entende sinônimos e ordena por relevância.
 * Depende dos arquivos da pasta dados/.
 */

/** Palavra digitada: termos equivalentes usados nos documentos. */
const SINONIMOS = {
  aipim: 'mandioca',
  bananal: 'banana',
  banco: 'penhor financiado',
  boi: 'gado pecuario animal',
  caminhao: 'transporte',
  cavalo: 'pecuario animal',
  chuva: 'alagamento inundacao',
  colheitadeira: 'maquina',
  consertar: 'conserto',
  demora: 'prazo',
  enchente: 'alagamento inundacao',
  estiagem: 'seca',
  estragou: 'dano',
  eucalipto: 'floresta',
  financiado: 'penhor',
  fogo: 'incendio',
  furto: 'roubo',
  gado: 'pecuario bovino animal',
  galpao: 'benfeitorias',
  indenizacao: 'pagamento',
  macaxeira: 'mandioca',
  madeira: 'floresta',
  morrer: 'morre morte',
  morreu: 'morre morte',
  operador: 'empregado',
  pagar: 'paga pagamento',
  pedra: 'obstaculo',
  pinus: 'floresta',
  porteira: 'multirrisco patrimonial',
  quebrou: 'acidente conserto',
  quitado: 'benfeitorias',
  roubo: 'furto',
  safrinha: 'milho',
  seca: 'estiagem',
  silo: 'estoque',
  subsidio: 'psr',
  subvencao: 'psr',
  swiss: 'swiss re',
  toco: 'obstaculo',
  tokio: 'tokio marine',
  trator: 'maquina equipamento',
  vaca: 'gado pecuario animal',
  vidro: 'cabine',
};

/** Palavras comuns demais para ajudar na busca. */
const PALAVRAS_IGNORADAS = new Set(
  (
    'a o as os de da do das dos em no na nos nas um uma e ou que qual quais como para por com se ' +
    'eu meu minha tem ter quando onde ser esta coberto coberta cobre cobertura seguro seguros ' +
    'seguradora seguradoras pode'
  ).split(' '),
);

const PONTOS = {
  titulo: 10,
  texto: 4,
  sinonimoNoTitulo: 5,
  sinonimoNoTexto: 2,
  fraseNoTitulo: 12,
  nomeDaSeguradora: 20,
  duvida: 3,
};

const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Tira o plural simples: "máquinas" encontra "máquina". */
const radical = (palavra) => (palavra.length > 4 ? palavra.replace(/(oes|s)$/, '') : palavra);

const contemPalavra = (texto, palavra) => new RegExp(`(^|[^a-z0-9])${palavra}`).test(texto);

/** Separa a pergunta em palavras úteis. */
function extrairTermos(pergunta) {
  const palavras = normalizar(pergunta)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const uteis = palavras.filter((palavra) => !PALAVRAS_IGNORADAS.has(palavra));
  return (uteis.length ? uteis : palavras).map(radical);
}

function criarIndice() {
  const indexar = (tipo, lista, titulo, texto) =>
    lista.map((item) => ({
      tipo,
      item,
      titulo: normalizar(titulo(item)),
      texto: normalizar(texto(item)),
    }));

  return [
    ...indexar(
      'duvida',
      DUVIDAS,
      (d) => d.pergunta,
      (d) => [d.resposta, d.tema, d.buscaExtra].join(' '),
    ),
    ...indexar(
      'produto',
      PRODUTOS,
      (p) => `${p.seguradora} ${p.nome}`,
      (p) =>
        [
          TIPOS_DE_PRODUTO[p.tipo],
          p.cobre,
          p.adicionais,
          p.naoCobre,
          p.rateio,
          p.carencia,
          p.calculo,
          ...p.atencao,
        ].join(' '),
    ),
    ...indexar(
      'seguradora',
      SEGURADORAS,
      (s) => s.nome,
      (s) => `${s.resumo} ${s.regiao}`,
    ),
    ...indexar(
      'glossario',
      GLOSSARIO,
      (g) => g.termo,
      (g) => g.significado,
    ),
  ];
}

const INDICE = criarIndice();

/** Pontos que uma palavra rende em um registro do índice. */
function pontuarTermo(registro, termo) {
  if (contemPalavra(registro.titulo, termo)) return PONTOS.titulo;
  if (contemPalavra(registro.texto, termo)) return PONTOS.texto;

  const sinonimos = SINONIMOS[termo]?.split(' ') ?? [];
  return Math.max(
    0,
    ...sinonimos.map((sinonimo) => {
      if (contemPalavra(registro.titulo, sinonimo)) return PONTOS.sinonimoNoTitulo;
      if (contemPalavra(registro.texto, sinonimo)) return PONTOS.sinonimoNoTexto;
      return 0;
    }),
  );
}

/** Devolve os registros encontrados, do mais ao menos relevante. */
function buscar(pergunta) {
  const termos = extrairTermos(pergunta);
  if (!termos.length) return [];
  const frase = normalizar(pergunta.trim());

  return INDICE.map((registro) => {
    const pontos = termos.map((termo) => pontuarTermo(registro, termo));
    const encontrados = pontos.filter(Boolean).length;
    if (encontrados < Math.ceil(termos.length / 2)) return null;

    let total = pontos.reduce((soma, ponto) => soma + ponto, 0);
    if (registro.titulo.includes(frase)) total += PONTOS.fraseNoTitulo;
    if (registro.tipo === 'seguradora' && registro.titulo.startsWith(frase)) {
      total += PONTOS.nomeDaSeguradora;
    }
    if (registro.tipo === 'duvida') total += PONTOS.duvida;

    return { ...registro, relevancia: (total * encontrados) / termos.length };
  })
    .filter(Boolean)
    .sort((a, b) => b.relevancia - a.relevancia);
}
