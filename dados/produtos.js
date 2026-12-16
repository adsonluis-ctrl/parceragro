/**
 * Produtos por seguradora, lidos nas condições gerais.
 *
 * tipo: chave de TIPOS_DE_PRODUTO
 * leitura: quanto do documento foi lido (Completa, Quase completa, Parcial...)
 * Campos opcionais que não existem no produto ficam de fora.
 */

const TIPOS_DE_PRODUTO = {
  maquinas: 'Máquinas e patrimônio',
  safra: 'Safra',
  frutas: 'Frutas e hortaliças',
  floresta: 'Floresta',
  pecuario: 'Pecuário',
};

const PRODUTOS = [
  {
    seguradora: 'Allianz',
    nome: 'Equipamentos Agrícolas (penhor)',
    tipo: 'maquinas',
    versao: 'Dez/2025',
    leitura: 'Completa',
    cobre: 'Acidente de causa externa.',
    adicionais:
      'Roubo e furto, danos elétricos, aluguel, viagem de entrega até 250 km, proximidade de água, responsabilidade civil e acidentes pessoais do operador.',
    naoCobre:
      'Equipamento florestal, transformador, gerador e bem em viagem de entrega antes da posse.',
    rateio: 'Risco total: há rateio se o valor atual passar do limite contratado (cl. 13.2).',
    pagamento: '30 dias para decidir e mais 30 para pagar.',
    atencao: [
      'Roubo e furto não estão na básica.',
      'Aluguel tem carência de 5 dias.',
      'No plurianual, o limite pode cair até 20% a partir do segundo ano.',
    ],
    documento:
      'https://www.allianz.com.br/content/dam/onemarketing/iberolatam/allianz-br/doc-para-links/CGEquipamentosAgricolas_1225.pdf',
  },
  {
    seguradora: 'Allianz',
    nome: 'Equipamentos Agrícolas (benfeitorias)',
    tipo: 'maquinas',
    versao: 'Dez/2025',
    leitura: 'Quase completa',
    cobre: 'Acidente de causa externa, para bem não financiado.',
    adicionais:
      'Roubo e furto, danos elétricos, aluguel, viagem de entrega até 250 km, proximidade de água e responsabilidade civil.',
    naoCobre: 'Equipamento florestal, transformador, gerador, danos morais e poluição.',
    rateio: 'Sem rateio se o valor declarado for ao menos 50% do apurado (cl. 13.4).',
    pagamento: '30 dias para decidir e mais 30 para pagar.',
    atencao: ['Roubo e furto não estão na básica.'],
    documento:
      'https://www.allianz.com.br/content/dam/onemarketing/iberolatam/allianz-br/doc-para-links/CG_Equipamentos_Agricolas_Benfeitorias%20Rurais_122025.pdf',
  },
  {
    seguradora: 'AXA',
    nome: 'Equipamentos (Riscos Diversos)',
    tipo: 'maquinas',
    versao: 'Dez/2025',
    leitura: 'Parcial',
    cobre: 'Danos de causa externa, com ou sem roubo, conforme a básica escolhida.',
    adicionais:
      'Danos elétricos, proximidade de água, aluguel, viagem de entrega, piloto automático e GPS, vidros e subtração sem vestígio.',
    naoCobre: 'Veículo licenciado para via pública, software, bem desmontado ou em desuso.',
    rateio: 'Há rateio sempre que o valor declarado for menor que o real (cl. 10.3).',
    pagamento: 'Até 30 dias após cumpridas as exigências.',
    atencao: [
      'O trecho lido não cita máquina agrícola. Confirme com a AXA qual documento rege o agro.',
      'A central de ajuda da AXA separa penhor rural (compra com BNDES) de benfeitorias (demais casos).',
    ],
    documento:
      'https://axa.com.br/minio/cms/CG_RD_EQUIPAMENTOS_15414_901605_2014_39_20251210_fbc0f0de30.pdf',
  },
  {
    seguradora: 'Essor',
    nome: 'Penhor Rural',
    tipo: 'maquinas',
    versao: 'Abr/2020',
    leitura: 'Completa',
    cobre:
      'Incêndio, colisão, queda, raio, explosão, roubo com arrombamento, enchente, vendaval e granizo.',
    adicionais: 'Danos elétricos, aluguel e responsabilidade civil.',
    naoCobre:
      'Furto simples (salvo cláusula particular), roubo de peças isoladas, operador menor de 18 anos ou sem habilitação.',
    rateio: 'Há rateio se o limite for menor que 80% do valor apurado (cl. 33).',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Em dano parcial, não desconta depreciação (cl. 15.2.4).',
      'Havendo mais de uma participação do cliente, vale a maior.',
    ],
    documento:
      'https://www.essor.com.br/wp-content/uploads/condicoes_gerais_penhor_rural_06_04_2020.pdf',
  },
  {
    seguradora: 'Essor',
    nome: 'Benfeitorias',
    tipo: 'maquinas',
    versao: 'Jun/2020',
    leitura: 'Quase completa',
    cobre: 'Máquinas e implementos não financiados nem dados em garantia.',
    adicionais: 'Aluguel e responsabilidade civil.',
    naoCobre: 'Bem financiado, veículo licenciado, software, desgaste e sobrecarga.',
    rateio: 'Há rateio quando o valor segurado é menor que o real. Percentual não localizado.',
    pagamento: '30 dias após cumpridas as exigências.',
    atencao: ['A participação do cliente não se aplica na indenização integral.'],
    documento:
      'https://www.essor.com.br/wp-content/uploads/condicoes_gerais_seguro_benfeitorias_20_06_2020.pdf',
  },
  {
    seguradora: 'HDI',
    nome: 'Penhor Rural e Benfeitorias',
    tipo: 'maquinas',
    versao: 'Notícia de 2023',
    leitura: 'Sem documento',
    cobre: 'Máquinas e equipamentos agrícolas, financiados (penhor) ou não (benfeitorias).',
    adicionais:
      'Danos elétricos, vidros da cabine, responsabilidade civil, obstáculo no solo, furto simples, aluguel, transporte e proximidade de água.',
    naoCobre: 'Não consultado.',
    rateio: 'Não consultado.',
    pagamento: 'Não consultado.',
    atencao: [
      'As condições gerais ainda não foram encontradas. Baixe no portal do corretor.',
      'Nenhum produto de safra encontrado.',
    ],
    documento:
      'https://cqcs.com.br/noticia/hdi-possui-coberturas-que-podem-ajudar-produtores-rurais/',
  },
  {
    seguradora: 'Mapfre',
    nome: 'Multirrisco Rural',
    tipo: 'maquinas',
    versao: 'Versão 1.7',
    leitura: 'Quase completa',
    cobre:
      'Benfeitorias: incêndio, raio e explosão. Máquinas: acidente, roubo com arrombamento, incêndio e vendaval acima de 54 km/h.',
    adicionais:
      'Vendaval, alagamento, danos elétricos, roubo, furto simples, vidros, aluguel, lucros cessantes e responsabilidade civil (fuga de animais, turismo rural, máquinas, empregador).',
    naoCobre:
      'Animais, plantações, pastagens, produto ao ar livre (silo bolsa é exceção) e equipamento com mais de 30 anos sem contratação específica.',
    rateio:
      'Risco relativo em incêndio, acidente e roubo. Rateio parcial é opcional, com prêmio 5% a 30% maior (cl. 17).',
    pagamento: 'De 30 a 120 dias após o último documento.',
    atencao: [
      'Franquia e participação do cliente são descontos separados e podem se somar.',
      'Aluguel: até 6 meses, no máximo um sexto do limite por mês.',
      'Fuga de animais exclui falha no cercamento.',
    ],
    documento: 'https://www.mapfre.com.br/media/cc_multirrisco-rural_v1-7_f.pdf',
  },
  {
    seguradora: 'Mapfre',
    nome: 'Penhor Rural',
    tipo: 'maquinas',
    versao: 'Versão 1.2',
    leitura: 'Parcial',
    cobre: 'Benfeitorias, máquinas e mercadorias em garantia de crédito rural.',
    adicionais:
      'Furto simples, danos elétricos, vidros, aluguel, vendaval, alagamento e roubo em benfeitorias.',
    naoCobre:
      'Animais, terras, pastagens, plantações, bens de terceiros e equipamento com mais de 30 anos.',
    rateio: 'Risco relativo como regra (cl. 7.1).',
    pagamento: 'Não localizado na parte lida.',
    atencao: [
      'Venda ou transferência do bem: avisar em até 30 dias.',
      'Penhor ou mudança no bem: avisar em 8 dias.',
    ],
    documento: 'https://www.mapfre.com.br/media/cc-penhor-rural_SEM-FESR_v1-2_f.pdf',
  },
  {
    seguradora: 'Porto',
    nome: 'Penhor Rural',
    tipo: 'maquinas',
    versao: 'Mar/2018',
    leitura: 'Completa',
    cobre: 'Incêndio, raio, explosão, impacto de veículos e acidente de causa externa.',
    adicionais:
      'Subtração do bem, danos elétricos, responsabilidade civil, aluguel, vidros e proximidade de água.',
    naoCobre:
      'Bem de terceiro, máquina desmontada, animais, lavouras, operação sobre ou dentro da água.',
    rateio: 'Há rateio se o limite for menor que 80% do valor apurado (cl. 15.3).',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Subtração (roubo) é adicional.',
      'Aluguel por no máximo 3 meses.',
      'Operador sem habilitação ou sob álcool perde o direito.',
    ],
    documento:
      'https://www.portoseguro.com.br/NovoInstitucional/static_files/CGs/agronegocios/Penhor%20Rural.pdf',
  },
  {
    seguradora: 'Sombrero',
    nome: 'Máquinas, Benfeitorias e Penhor Rural',
    tipo: 'maquinas',
    versao: 'Site da seguradora',
    leitura: 'Só divulgação',
    cobre:
      'Tratores, pulverizadores, colheitadeiras, implementos e equipamentos estacionários ou portáteis.',
    adicionais: 'Não consultado.',
    naoCobre: 'Não consultado.',
    rateio: 'Não consultado.',
    pagamento: 'Não consultado.',
    atencao: ['Produto confirmado no site, mas as condições gerais não foram lidas.'],
    documento:
      'https://sombreroseguros.com.br/tudo-sobre-os-seguros-de-maquinas-e-benfeitorias-rurais-e-de-penhor-rural/',
  },
  {
    seguradora: 'Sompo',
    nome: 'Penhor Rural',
    tipo: 'maquinas',
    versao: 'Mar/2026',
    leitura: 'Completa',
    cobre:
      'Colisão, capotagem, incêndio, explosão, raio, roubo e furto total, vidros da cabine, transporte e vendaval acima de 54 km/h.',
    adicionais: 'Danos elétricos e aluguel.',
    naoCobre:
      'Tráfego em via pública, má conservação, operação na água, equipamento emprestado ou arrendado sem aviso.',
    rateio: 'No risco relativo, há rateio se o declarado for menor que 80% do apurado (cl. 5.1.3).',
    pagamento: '30 dias para decidir e mais 30 para pagar.',
    atencao: [
      'Básica já traz roubo, furto total e vidros.',
      'Idade da máquina declarada errada reduz a indenização.',
      'Operar a menos de 30 metros de rio, lago ou represa exige informar.',
    ],
    documento: 'https://sompo.com.br/documents/d/guest/cc-penhor-rural-v1-5-2026-versao-comerc',
  },
  {
    seguradora: 'Swiss Re',
    nome: 'Máquinas Agrícolas',
    tipo: 'maquinas',
    versao: 'Notícia de 2020',
    leitura: 'Sem documento',
    cobre: 'Linha de máquinas agrícolas citada pela empresa em 2020.',
    adicionais: 'Não consultado.',
    naoCobre: 'Não consultado.',
    rateio: 'Não consultado.',
    pagamento: 'Não consultado.',
    atencao: ['Confirme se o produto continua ativo.'],
    documento:
      'https://revistaapolice.com.br/2020/09/swiss-re-corporate-solutions-avanca-no-segmento-de-agronegocios/',
  },
  {
    seguradora: 'Tokio Marine',
    nome: 'Agro Fazendas (penhor)',
    tipo: 'maquinas',
    versao: 'Dez/2025',
    leitura: 'Quase completa',
    cobre:
      'Equipamentos (acidente, roubo ou furto total com vestígios, incêndio, raio) e a fazenda (construções, moradia, silos, placas solares e mercadorias).',
    adicionais:
      'Danos elétricos, furto simples, vidros, transporte, aluguel, obstáculo no solo, vendaval, alagamento, lucros cessantes e responsabilidade civil.',
    naoCobre:
      'Pneu ou vidro danificado isoladamente, furto por funcionário, equipamento em demonstração.',
    rateio: 'Há rateio se o declarado for menor que 90% do apurado.',
    pagamento: '30 dias para decidir e mais 30 para pagar.',
    atencao: [
      'O texto se contradiz: a cl. 1.1 exclui bem em garantia de crédito rural e a 12.2 diz que cobre justamente esse bem. Peça a posição por escrito.',
      'Grãos estocados: fermentação só com umidade de até 13% e termometria.',
      'Aluguel: até 6 meses, um sexto do limite por mês.',
    ],
    documento:
      'https://www.tokiomarine.com.br/wp-content/uploads/2025/12/202512-PENHOR-RURAL-SEM-FESR-15414622040202317-CG.pdf',
  },
  {
    seguradora: 'Tokio Marine',
    nome: 'Benfeitorias',
    tipo: 'maquinas',
    versao: 'Out/2022',
    leitura: 'Completa',
    cobre:
      'Máquinas: incêndio, raio, colisão, capotagem e roubo ou furto total com vestígios. Benfeitorias: incêndio, raio, explosão e impacto de veículos.',
    adicionais:
      'Danos elétricos, obstáculo no solo, água, furto simples, vidros, transporte, aluguel e prestação de serviços.',
    naoCobre:
      'Plantações, notebooks, veículos licenciados e área a menos de 50 m de água com desnível menor que 3 m (alagamento).',
    rateio: 'Há rateio se o declarado for menor que 90% do apurado (cl. 22.4).',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Colheitadeira: a cláusula de incêndio exige limpeza a cada 6 horas e sistema funcionando.',
      'Rastreador desligado pode tirar o direito.',
      'Via pública só entre frentes de trabalho, até 30 km.',
    ],
    documento:
      'https://www.tokiomarine.com.br/wp-content/uploads/2024/05/Benfeitoria-agro-condicoes-gerais-202210.pdf',
  },
  {
    seguradora: 'Allianz',
    nome: 'Custeio Agrícola',
    tipo: 'safra',
    versao: 'Dez/2025',
    leitura: 'Completa',
    cobre: 'Incêndio, raio, ventos fortes, granizo, geada, chuva excessiva e inundação.',
    adicionais: 'Seca, não germinação e qualidade de grãos.',
    naoCobre:
      'Solo tipo 1, cultivo consorciado, pragas, plantio fora do ZARC, terras indígenas e áreas embargadas.',
    seca: 'Adicional',
    carencia: '6 dias, prorrogáveis até o estádio V2 em mais de 75% da área.',
    calculo: '(segurada − colhida) ÷ segurada × custo × área − franquia',
    pagamento: '30 dias para decidir e mais 30 para pagar.',
    atencao: [
      'Cliente precisa comprovar 85% do custo com nota fiscal.',
      'Perda total paga 30% até 30 dias, 60% de 31 a 120 e 100% depois.',
      'Aviso em 8 dias corridos. Seca e chuva excessiva: 5 dias após o fim do período.',
    ],
    documento:
      'https://www.allianz.com.br/content/dam/onemarketing/iberolatam/allianz-br/doc-para-links/ALLIANZ_CUSTEIO_AGR%C3%8DCOLA_%20SEMFESR_Dez25.pdf',
  },
  {
    seguradora: 'Allianz',
    nome: 'Produtividade Agrícola',
    tipo: 'safra',
    versao: 'Sem data (processo de 2007)',
    leitura: 'Completa',
    cobre: 'Incêndio, ventos fortes, granizo, geada e chuva excessiva.',
    adicionais: 'Seca, inundação e não germinação (até 40% do limite).',
    naoCobre: 'Cultura consorciada ou intercalar e lavoura fora do zoneamento.',
    seca: 'Adicional',
    carencia: '6 dias, prorrogáveis até 15 cm em mais de 75% da área.',
    calculo: '(segurada − colhida) × área × preço − franquia',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: ['Perda total não tem franquia.'],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414_002759_2007-17.pdf',
  },
  {
    seguradora: 'Essor',
    nome: 'Agrícola Grãos',
    tipo: 'safra',
    versao: 'Sem data (processo de 2012)',
    leitura: 'Quase completa',
    cobre:
      "Granizo, geada, excesso de chuva, ventos, estiagem, inundação, incêndio e tromba d'água, conforme contratado.",
    adicionais: 'Replantio.',
    naoCobre: 'Pragas, doenças, queda de preço e qualidade do produto.',
    seca: 'Conferir se foi contratada',
    carencia:
      '2 dias; 15 para geada e estiagem. Pode se estender até 70% das plantas atingirem o estádio.',
    calculo: '(garantida − obtida) ÷ garantida × limite',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Multirrisco para soja, milho, trigo, arroz, cevada e feijão.',
      'Incêndio sem registro no Corpo de Bombeiros perde o direito.',
      'Usa a média dos últimos 5 anos do cliente ou, sem histórico, a do IBGE.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414_004511_2012-58.pdf',
  },
  {
    seguradora: 'Essor',
    nome: 'Agrícola Custeio',
    tipo: 'safra',
    versao: '2018',
    leitura: 'Completa',
    cobre:
      'Granizo, geada, chuva, ventos, estiagem, inundação, incêndio, raio e temperatura, conforme contratado.',
    adicionais: 'Replantio, menos por estiagem.',
    naoCobre: 'Área de primeiro plantio, pós-pastagem ou mata e perda de qualidade.',
    seca: 'Conferir se foi contratada',
    carencia: '10 dias; 15 para geada e estiagem.',
    calculo: '(garantida − obtida) ÷ garantida × limite × % de despesas − franquia',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Grãos, algodão, cana e café.',
      'Até 15% do limite dispensa nota fiscal.',
      'Depois do fim da colheita, não se aceita novo aviso.',
      'O documento não traz o nome da seguradora: a atribuição à Essor é dedução.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414.900127201873.pdf',
  },
  {
    seguradora: 'Mapfre',
    nome: 'Custeio Agrícola',
    tipo: 'safra',
    versao: 'Versão 1.3',
    leitura: 'Quase completa',
    cobre: "Incêndio, raio, tromba d'água, ventos, granizo, chuva excessiva, seca e geada.",
    adicionais: 'Não emergência/replantio e proteção da atividade rural.',
    naoCobre:
      'Primeiro ano pós-pastagem, mata ou cerrado; cultura consorciada; seca em propriedade com mais de 70% de solo tipo 1.',
    seca: 'Já vem na básica',
    carencia: '6 dias, prorrogáveis até 15 cm em mais de 70% da área. Cana não tem carência.',
    calculo: '(garantida − obtida) ÷ garantida × área × custeio por hectare',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Nível de cobertura até 85%.',
      'Qualidade só para soja.',
      'Venda, penhor ou mudança de área: avisar em 8 dias.',
    ],
    documento: 'https://www.mapfre.com.br/media/condicoes-gerais-custeio-V13.pdf',
  },
  {
    seguradora: 'Sancor',
    nome: 'Agrícola Grãos',
    tipo: 'safra',
    versao: 'Dez/2017',
    leitura: 'Quase completa',
    cobre:
      'Granizo, geada, chuva excessiva, ventos a partir de 54 km/h, seca, incêndio, raio e inundação imprevista, conforme a cobertura.',
    adicionais: 'Replantio (até 75% do limite), qualidade de trigo e cevada, salvamento.',
    naoCobre: 'Pragas, lucro cessante, queda de cotação e seca por quebra da irrigação.',
    seca: 'Conferir se foi contratada',
    carencia: '3 dias; 15 para geada e seca.',
    calculo: '(segurada − obtida) ÷ segurada × limite',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Café tem condições próprias, inclusive para quebra da safra seguinte.',
      'Cana: só incêndio, e termina 30 dias antes da colheita.',
      'Replantio exige 4 hectares afetados ou mais.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414.901493201769.pdf',
  },
  {
    seguradora: 'Sancor',
    nome: 'Granizo',
    tipo: 'safra',
    versao: 'Sem data (processo de 2013)',
    leitura: 'Parcial',
    cobre: 'Granizo.',
    adicionais: 'Geada e replantio, só para grãos e algodão.',
    naoCobre:
      'Seca, ventos, chuva, inundação e incêndio sem adicional; primeiro ou segundo ano após cerrado, mata ou pastagem.',
    seca: 'Não cobre',
    carencia: '3 dias.',
    calculo: '% de dano × limite × área atingida ÷ área segurada − franquia',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: ['Perda total não tem franquia.'],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414_900039_2013-67.pdf',
  },
  {
    seguradora: 'Sombrero',
    nome: 'Custeio Agrícola',
    tipo: 'safra',
    versao: 'Sem data (processo de 2021)',
    leitura: 'Completa',
    cobre:
      "Incêndio, raio, tromba d'água, ventos, granizo, chuva excessiva, estiagem, geada e variação de temperatura.",
    adicionais: "Reembolso de plantio por chuva, tromba d'água e granizo.",
    naoCobre:
      'Área com mais de 50% de solo arenoso, recém-desmatada ou de pastagem; pragas; consórcio, menos milho com braquiária.',
    seca: 'Já vem na básica',
    carencia: 'Começa com a 2ª folha ou o 1º trifólio em 70% da unidade.',
    calculo: 'Limite × percentual de perda',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Não tem cláusula de franquia.',
      'Cliente tem 48 horas úteis para contestar o laudo.',
      'Replantio não vale para amendoim, fava e feijão.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/produtos-de-seguro-rural-1/graos/sombrero/cg-custeio-agricola',
  },
  {
    seguradora: 'Sompo',
    nome: 'Agrícola Produtividade',
    tipo: 'safra',
    versao: '2019',
    leitura: 'Completa',
    cobre: "Incêndio, tromba d'água, chuva, geada, granizo, ventos, temperatura, seca e inundação.",
    adicionais: 'Não germinação, com carência de 6 dias.',
    naoCobre:
      'Mata, pastagem ou cerrado no primeiro e segundo ano; cultura consorciada; seca em lavoura irrigada.',
    seca: 'Já vem na básica',
    carencia: '6 dias ou até 15 cm em mais de 75% da área, o que demorar mais.',
    calculo: '(garantida − obtida) ÷ garantida × valor segurado − salvados − franquia',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: ['Exige segurar toda a área plantada da cultura.', 'Perda total não tem franquia.'],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414.900967_201836.pdf',
  },
  {
    seguradora: 'Swiss Re',
    nome: 'Multirrisco',
    tipo: 'safra',
    versao: 'Sem data (processo de 2005)',
    leitura: 'Parcial',
    cobre:
      "Granizo, seca, geada, ventos, tromba d'água, chuva, inundação, temperatura, raio e incêndio.",
    adicionais: 'Replantio, até 25% do limite.',
    naoCobre: 'Pragas, qualidade, variação de preço e lucro cessante.',
    seca: 'Já vem na básica',
    carencia: 'Mais de 60% das plantas acima de 15 cm (verão) ou 10 cm (inverno).',
    calculo: '(garantida − obtida) × preço × área',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Laudo sem assinatura em 48 horas vale como concordância.',
      'Se o perito recomendar replantio e o cliente não fizer, a área sai da apólice.',
      'Perito vai em até 10 dias.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/produtos-de-seguro-rural-1/graos/swiss-re/cg-multirrisco-sem-fesr',
  },
  {
    seguradora: 'Swiss Re',
    nome: 'Receita Agrícola (soja)',
    tipo: 'safra',
    versao: 'Sem data (processo de 2010)',
    leitura: 'Completa',
    cobre: 'Eventos climáticos e variação do preço da soja.',
    adicionais: 'Replantio.',
    naoCobre: 'Solo tipo 1, pragas, perda de qualidade e perdas pós-colheita.',
    seca: 'Já vem na básica',
    carencia: 'Quando 60% das plantas passam de 15 cm.',
    calculo: 'Receita esperada × nível de cobertura − receita obtida',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Preço pela bolsa de Chicago, convertido pelo dólar médio do mês anterior.',
      'Em solo tipo 2, a produtividade garantida pode cair 15%.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414_004321_2010-79.pdf',
  },
  {
    seguradora: 'Swiss Re',
    nome: 'Granizo',
    tipo: 'safra',
    versao: 'Mai/2014',
    leitura: 'Parcial',
    cobre: 'Granizo em grãos, algodão, goiaba e maçã.',
    adicionais: 'Geada, ventos fortes, incêndio e replantio (menos amendoim).',
    naoCobre: "Nos grãos: alagamento, seca, raio, tromba d'água e demora na colheita.",
    seca: 'Não cobre',
    carencia: '7 dias para granizo e geada.',
    calculo: 'Dano apurado − franquia, por quadra atingida',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: ['Perito em até 10 dias nos grãos.'],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414_004559_2005-37.pdf',
  },
  {
    seguradora: 'Tokio Marine',
    nome: 'Agrícola Custeio',
    tipo: 'safra',
    versao: '2020 e 2021',
    leitura: 'Quase completa',
    cobre:
      "Coberturas separadas: incêndio e raio, tromba d'água, chuva, geada, granizo, ventos, temperatura, seca, inundação e vento frio.",
    adicionais: 'Não germinação.',
    naoCobre:
      'Área recém-convertida, pós-cana e consórcio sem autorização, seca em lavoura irrigada e semente própria (menos amendoim e arroz).',
    seca: 'Conferir se foi contratada',
    carencia: '144 horas, prorrogáveis até 15 cm em mais de 75% da área.',
    calculo: '(custo × área) × (garantida − obtida) ÷ garantida',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Participação do cliente de 20% na versão de 2020.',
      'Incêndio sem registro no Corpo de Bombeiros perde a indenização.',
      'Não apareceu entre as que operaram no PSR em 2024: confirme a subvenção.',
    ],
    documento:
      'https://www.tokiomarine.com.br/wp-content/uploads/2021/07/agricola-custeio-condicoes-gerais-072021v1.pdf',
  },
  {
    seguradora: 'Too',
    nome: 'Multirrisco Produtividade',
    tipo: 'safra',
    versao: 'Nov/2020',
    leitura: 'Completa',
    cobre:
      "Granizo, seca, geada, vendaval, tromba d'água, chuva, inundação, temperatura, raio e incêndio.",
    adicionais: 'Replantio, qualidade e salvamento.',
    naoCobre: 'Pragas, variação de preço, semente de má qualidade e soja louca.',
    seca: 'Já vem na básica',
    carencia:
      'Mais de 60% das plantas acima de 15 cm (verão) ou 10 cm (inverno). Após o plantio: vistoria e 7 dias.',
    calculo: 'Esperada × nível × preço × área × (garantida − obtida) ÷ garantida',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Aviso em 8 dias corridos. Seca e chuva excessiva: 5 dias após o fim do período.',
      'Há rateio se o declarado for menor que 90% do apurado.',
      'As regras de replantio se contradizem no texto. Peça confirmação.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/produtos-de-seguro-rural-1/graos/too/cg-produtividade-sem-fesr',
  },
  {
    seguradora: 'Essor',
    nome: 'Frutas e Hortaliças',
    tipo: 'frutas',
    versao: 'Sem data (processo de 2012)',
    leitura: 'Completa',
    cobre:
      'Granizo na maioria das culturas. Chuva, geada, vento e estiagem só em culturas e coberturas específicas.',
    adicionais:
      'Geada em uva, queda de parreiral, replantio de tomate indústria e tela de cultivo protegido.',
    naoCobre: 'Pragas, doenças, roubo, queda de cotação e impossibilidade de venda.',
    carencia:
      '2 dias na maioria das frutas; 7 em alho, cebola, batata, tomate de mesa, morango e pimentão; 15 em melão e melancia.',
    calculo: '% de dano × limite − franquia',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Uva: geada é adicional, com carência de 15 dias.',
      'Fruto que cai da categoria 1 para a 2 conta como 50% de dano em caqui, figo, goiaba, manga e pêssego.',
      'O documento não traz o nome da seguradora: a atribuição à Essor é dedução.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414_004513_2012-47.pdf',
  },
  {
    seguradora: 'Sancor',
    nome: 'Frutas e Hortaliças',
    tipo: 'frutas',
    versao: 'Mar/2018',
    leitura: 'Parcial',
    cobre: 'Granizo, geada, chuva, frio, ventos a partir de 54 km/h e seca, conforme a cultura.',
    adicionais: 'Raleio, produção mínima, tratamento fitossanitário e geada para uva.',
    naoCobre: 'Pragas, fogo, roubo, queda de preço e falta de irrigação quando exigida.',
    carencia: 'Maçã e pera: 3 dias.',
    calculo: '% de dano × limite da área atingida − franquia',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Maçã, pera, uva, tomate, cítricos, melão, melancia, manga, mamão e morango, entre outras.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414.900131201831.pdf',
  },
  {
    seguradora: 'Porto',
    nome: 'Granizo para pomares e hortas',
    tipo: 'frutas',
    versao: 'Guia do Ministério de 2022',
    leitura: 'Sem documento',
    cobre: 'Granizo para cerca de 30 frutas e hortaliças.',
    adicionais: 'Não consultado.',
    naoCobre: 'Não consultado.',
    carencia: 'Não consultado.',
    calculo: 'Não consultado.',
    pagamento: 'Não consultado.',
    atencao: [
      'O multirrisco de grãos foi encerrado em 1º de novembro de 2022. Não cote soja e milho na Porto.',
      'Confirme se o granizo continua à venda.',
    ],
    documento: 'https://www.portoseguro.com.br/seguro-para-agronegocios',
  },
  {
    seguradora: 'Fairfax',
    nome: 'Florestas',
    tipo: 'floresta',
    versao: 'Mai/2015',
    leitura: 'Completa',
    cobre: 'Incêndio, raio, explosão e queda de aeronaves em floresta plantada ou nativa.',
    adicionais: 'Combate a incêndio, fenômenos meteorológicos, ventos fortes e madeira cortada.',
    naoCobre: 'Pragas, doenças, queimada para limpeza e instalações.',
    carencia: 'Ventos e outros fenômenos: 90 dias após o transplante, em plantio recente.',
    calculo: '% de perda × valor por hectare × área − franquia',
    pagamento: 'Até 30 dias após os documentos.',
    atencao: [
      'Aviso de corte com 15 dias.',
      'Madeira cortada: a cobertura termina 45 dias após o corte.',
      'Floresta acima de 4 anos: o inventário é por conta do cliente.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/15414_901782_2014-15.pdf',
  },
  {
    seguradora: 'Allianz',
    nome: 'Pecuário',
    tipo: 'pecuario',
    versao: 'Tabela do Ministério, sem data',
    leitura: 'Só tabela',
    cobre: 'Morte por asfixia, raio, envenenamento, incêndio, calor, granizo e frio.',
    adicionais: 'Não listadas.',
    naoCobre: 'Doença não aparece na lista.',
    carencia: 'Não consultado.',
    calculo: '% de perdas × limite − franquia',
    pagamento: 'Não consultado.',
    atencao: [
      'Bovinos, búfalos, caprinos e ovinos.',
      'Participação de 5% a 20%.',
      'Confirme se ainda é vendido.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/PECUARIO.pdf',
  },
  {
    seguradora: 'Mapfre',
    nome: 'Pecuário',
    tipo: 'pecuario',
    versao: 'Tabela do Ministério, sem data',
    leitura: 'Só tabela',
    cobre: 'Morte por acidente, doença não epidêmica, raio, intoxicação, parto e outras.',
    adicionais: 'Não listadas.',
    naoCobre: 'Doença epidêmica.',
    carencia: 'Não consultado.',
    calculo: '(mortos − franquia) × valor do animal − participação',
    pagamento: 'Não consultado.',
    atencao: [
      'Bovinos, búfalos, caprinos, ovinos, suínos, asininos e muares.',
      'Franquia de 1% dos animais e participação de 10% a 15%.',
      'Confirme se ainda é vendido.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/PECUARIO.pdf',
  },
  {
    seguradora: 'Swiss Re',
    nome: 'Pecuário',
    tipo: 'pecuario',
    versao: 'Tabela do Ministério, sem data',
    leitura: 'Só tabela',
    cobre:
      'Morte por acidente, doença, parto, raio, intoxicação e eutanásia indicada por veterinário.',
    adicionais: 'Coberturas com participação de 0% a 50%.',
    naoCobre: 'Não listado.',
    carencia: 'Não consultado.',
    calculo: 'Limite − participação ou franquia',
    pagamento: 'Não consultado.',
    atencao: [
      'Animais de consumo, produção e reprodução.',
      'Participação de 5% a 50%. Rebanho mínimo de 3 a 9 cabeças.',
      'Confirme se ainda é vendido.',
    ],
    documento:
      'https://www.gov.br/agricultura/pt-br/assuntos/riscos-seguro/seguro-rural/documentos-seguro-rural/PECUARIO.pdf',
  },
];
