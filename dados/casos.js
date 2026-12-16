/**
 * O que o cliente quer proteger: onde cotar e o que perguntar.
 *
 * foto: nome do arquivo em img/fotos, sem a extensão
 * perguntas: chave de PERGUNTAS_PARA_COTAR
 */

const PERGUNTAS_PARA_COTAR = {
  lavoura: [
    'Qual é a cultura e a área total plantada?',
    'Município e coordenadas da área?',
    'Data prevista de plantio e tipo de solo?',
    'É área nova, pós-pastagem, pós-cana ou consorciada?',
    'É irrigada?',
    'Tem histórico de produtividade dos últimos 5 anos?',
    'Financiou o custeio? Com qual banco?',
    'Quer cobrir o custo investido ou a produtividade?',
    'Guarda as notas fiscais de insumos?',
  ],
  maquinas: [
    'Marca, modelo, ano e número de série?',
    'Está financiada ou em garantia de crédito rural?',
    'Quanto vale hoje no mercado?',
    'Quem opera? Tem habilitação e treinamento?',
    'Roda em via pública ou trabalha perto de rio ou represa?',
    'Presta serviço para terceiros?',
    'Quer roubo, vidros, danos elétricos e aluguel de substituta?',
  ],
  animais: [
    'Espécie, raça, idade e quantidade?',
    'Qual é a finalidade: corte, leite, reprodução?',
    'Valor por animal?',
    'Tem controle de vacinas e veterinário responsável?',
    'Quer cobrir doença ou só acidente?',
  ],
  floresta: [
    'Espécie, idade e área dos talhões?',
    'Tem aceiro e plano de combate a incêndio?',
    'Quando está previsto o corte?',
    'Quer cobrir vento além de incêndio?',
  ],
  fazenda: [
    'Quais construções, silos e estoques existem?',
    'Algum bem está em garantia de crédito rural?',
    'Tem turismo, animais soltos perto de estrada ou funcionários?',
    'Quer cobrir a parada da atividade (lucros cessantes)?',
  ],
};

const CASOS = [
  {
    nome: 'Soja, milho ou trigo',
    foto: 'soja',
    seguradoras: ['Essor', 'Mapfre', 'Allianz', 'Swiss Re', 'Sancor', 'Sompo', 'Sombrero', 'Too'],
    perguntas: 'lavoura',
    aviso: 'Pergunte pela seca: na Allianz ela é adicional. Não cote na Porto.',
  },
  {
    nome: 'Frutas e hortaliças',
    foto: 'frutas',
    seguradoras: ['Essor', 'Sancor', 'Porto', 'Mapfre', 'Swiss Re', 'Sompo'],
    perguntas: 'lavoura',
    aviso: 'Na maioria dos produtos, só granizo. Confirme se a Porto ainda vende.',
  },
  {
    nome: 'Café',
    foto: 'cafe',
    seguradoras: ['Mapfre', 'Sancor', 'Swiss Re', 'Sompo', 'Essor', 'Fairfax'],
    perguntas: 'lavoura',
    aviso: 'A Sancor tem cobertura para quebra da safra seguinte, junto com a de geada.',
  },
  {
    nome: 'Cana-de-açúcar',
    foto: 'cana',
    seguradoras: ['Mapfre', 'Swiss Re', 'Sombrero', 'Essor', 'Sancor', 'Fairfax'],
    perguntas: 'lavoura',
    aviso: 'Na Sancor, só incêndio. Na Mapfre, cana não tem carência.',
  },
  {
    nome: 'Trator e colheitadeira',
    foto: 'trator',
    seguradoras: [
      'Sompo',
      'Allianz',
      'Tokio Marine',
      'Porto',
      'Essor',
      'AXA',
      'HDI',
      'Sombrero',
      'Mapfre',
    ],
    perguntas: 'maquinas',
    aviso: 'Primeiro descubra se a máquina está financiada: define penhor ou benfeitorias.',
  },
  {
    nome: 'Fazenda (porteira fechada)',
    foto: 'fazenda',
    seguradoras: ['Mapfre', 'Tokio Marine'],
    perguntas: 'fazenda',
    aviso: 'Plantação em pé, animais e pastagem ficam fora. Avise o cliente por escrito.',
    mensagem: MENSAGEM_PORTEIRA_FECHADA,
  },
  {
    nome: 'Gado e outros animais',
    foto: 'gado',
    seguradoras: ['Swiss Re', 'Mapfre', 'Fairfax', 'Allianz'],
    perguntas: 'animais',
    aviso: 'Na tabela do Ministério, a lista da Allianz não traz doença.',
  },
  {
    nome: 'Floresta plantada',
    foto: 'floresta',
    seguradoras: ['Fairfax', 'Swiss Re', 'Mapfre', 'Porto'],
    perguntas: 'floresta',
    aviso: 'Incêndio é a base. Vento entra como adicional na Fairfax.',
  },
  {
    nome: 'Pastagem',
    foto: 'pasto',
    seguradoras: ['Essor'],
    perguntas: 'lavoura',
    aviso: 'Seguro paramétrico, listado no guia do Ministério de 2022.',
  },
];
