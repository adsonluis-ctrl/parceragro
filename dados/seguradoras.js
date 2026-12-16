/**
 * Seguradoras da carteira.
 *
 * psr: fatia (%) da subvenção federal de 2024. Use null se não aparece no PSR
 * e 0 se for menos de 0,1%.
 */

const SEGURADORAS = [
  {
    nome: 'Allianz',
    psr: 6.5,
    resumo:
      'Safra, máquinas e pecuário a confirmar. Contratação digital de máquinas desde setembro de 2026.',
    regiao: 'Todo o país, com alguns casos sob consulta.',
  },
  {
    nome: 'AXA',
    psr: null,
    resumo: 'Máquinas e equipamentos. Nenhum produto de safra encontrado.',
    regiao: 'Não informada.',
  },
  {
    nome: 'Essor',
    psr: 15.2,
    resumo:
      'Safra, frutas e hortaliças, pastagem (paramétrico) e máquinas, com a AgroBrasil. A maior fatia do PSR fora do grupo BB.',
    regiao: 'BA, DF, GO, MA, MG, MS, MT, PA, PR, RS, SC, SP e TO.',
  },
  {
    nome: 'Fairfax',
    psr: 0.6,
    resumo: 'Safra, floresta, pecuário e aquícola. A única do guia de 2022 com aquícola.',
    regiao: 'Todo o país, com alguns casos sob consulta.',
  },
  {
    nome: 'HDI',
    psr: 0,
    resumo: 'Máquinas e patrimônio. Condições gerais ainda não encontradas.',
    regiao: 'Não informada.',
  },
  {
    nome: 'Mapfre',
    psr: 10.4,
    resumo: 'Safra, frutas, café, floresta, pecuário, máquinas e fazenda completa.',
    regiao: 'Todas as UFs, menos AC e AM.',
  },
  {
    nome: 'Porto',
    psr: 2.2,
    resumo:
      'Granizo para frutas e hortaliças e máquinas. O multirrisco de grãos foi encerrado em 2022.',
    regiao: 'BA, GO, MG, MS, MT, PR, SP e TO.',
  },
  {
    nome: 'Sancor',
    psr: 4.4,
    resumo: 'Safra, café, cana (incêndio), frutas e hortaliças.',
    regiao: 'Todas as UFs, menos AC e AM.',
  },
  {
    nome: 'Sombrero',
    psr: 3.8,
    resumo: 'Safra de verão e inverno, algodão, cana, milho com braquiária e máquinas.',
    regiao: 'Todo o país, com alguns casos sob consulta.',
  },
  {
    nome: 'Sompo',
    psr: 4.4,
    resumo: 'Safra, granizo para frutas, paramétrico e máquinas.',
    regiao: 'Todo o país, com alguns casos sob consulta.',
  },
  {
    nome: 'Swiss Re',
    psr: 6.1,
    resumo: 'Safra, receita, granizo, café, cana, floresta e pecuário. Máquinas a confirmar.',
    regiao: 'Todo o país.',
  },
  {
    nome: 'Tokio Marine',
    psr: null,
    resumo:
      'Safra, granizo, máquinas e fazenda. Não apareceu entre as que operaram no PSR em 2024.',
    regiao: 'Todas as UFs do guia, inclusive AC e AM.',
  },
  {
    nome: 'Too',
    psr: 2.1,
    resumo: 'Multirrisco para soja, milho e trigo, e paramétrico.',
    regiao: 'Todas as UFs do guia, inclusive AC e AM.',
  },
];
