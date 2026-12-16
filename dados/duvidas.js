/**
 * Perguntas e respostas da página inicial.
 *
 * tema: cria o filtro automaticamente
 * buscaExtra: palavras que levam a esta resposta, mas não aparecem na tela
 * mensagem (opcional): texto para copiar e mandar ao cliente
 */

const DUVIDAS = [
  {
    pergunta: 'O que é PSR?',
    resposta:
      'PSR é o Programa de Subvenção ao Prêmio do Seguro Rural: o governo federal paga uma parte do preço do seguro e o produtor paga o restante. Exemplo fictício: seguro de R$ 10.000 com subvenção de 40%, o governo paga R$ 4.000 e o produtor, R$ 6.000. Vale para safra, pecuário, aquícola e florestas. Não vale para trator, máquina, galpão ou porteira fechada. O dinheiro do programa é limitado: não prometa o desconto antes de a seguradora confirmar.',
    tema: 'Subvenção',
    buscaExtra: 'subsídio desconto governo subvenção federal programa prêmio significa',
  },
  {
    pergunta: 'O que quer dizer “15,2% do PSR” ao lado da seguradora?',
    resposta:
      'É a fatia que ela recebeu de tudo o que o governo pagou em subvenção em 2024. Mostra volume e experiência em seguro rural. Não é o desconto do cliente.',
    tema: 'Subvenção',
    buscaExtra: 'percentual porcentagem barra psr',
  },
  {
    pergunta: 'Penhor rural ou benfeitorias: qual usar?',
    resposta:
      'Pergunte se o bem está em garantia de crédito rural. Se estiver, é penhor rural. Se não, é benfeitorias. Na AXA, penhor rural aceita só equipamento comprado com recurso do BNDES.',
    tema: 'Máquinas',
    buscaExtra: 'financiado trator banco quitado',
  },
  {
    pergunta: 'A seca está coberta?',
    resposta:
      'Depende do produto. Já vem na básica em Mapfre Custeio, Sombrero, Sompo Produtividade, Swiss Re Multirrisco e Too. É adicional na Allianz. Na Tokio Marine, Essor e Sancor, confira se foi contratada. Seguro de granizo não cobre seca.',
    tema: 'Safra',
    buscaExtra: 'estiagem falta de chuva el niño',
  },
  {
    pergunta: 'Roubo de trator está coberto?',
    resposta:
      'Na Sompo, roubo e furto total já estão na básica. Na Essor, roubo com arrombamento também. Na Allianz e na Porto, é cobertura adicional. Furto simples, sem vestígio, quase sempre é adicional.',
    tema: 'Máquinas',
    buscaExtra: 'furto ladrão levaram máquina',
  },
  {
    pergunta: 'O que é rateio e como evitar?',
    resposta:
      'É a redução da indenização quando o bem foi declarado por menos do que vale. Exemplo da AXA: bem de R$ 118.000 declarado por R$ 95.000, com prejuízo de R$ 32.000, paga R$ 25.762,71. Evite declarando o valor de mercado atual e revisando na renovação.',
    tema: 'Máquinas',
    buscaExtra: 'valor declarado baixo proporcional infrasseguro',
  },
  {
    pergunta: 'Qual é a margem antes de ter rateio?',
    resposta:
      'Allianz benfeitorias: sem rateio a partir de 50% do valor apurado. Sompo, Porto e Essor penhor: a partir de 80%. Tokio Marine: a partir de 90%. AXA e Allianz penhor: sem margem localizada.',
    tema: 'Máquinas',
    buscaExtra: 'percentual valor declarado 80% 90%',
  },
  {
    pergunta: 'Quando é perda total de máquina?',
    resposta:
      'Quando o conserto chega a 75% do valor atual do bem. A regra vale em Allianz, AXA, Mapfre, Porto, Sompo e Tokio Marine Agro Fazendas.',
    tema: 'Máquinas',
    buscaExtra: 'pt indenização integral',
  },
  {
    pergunta: 'Máquina velha pode ser segurada?',
    resposta:
      'A Mapfre exclui equipamento com mais de 30 anos, salvo contratação específica. Na Sompo, idade declarada errada reduz a indenização. Nas demais, consulte a aceitação.',
    tema: 'Máquinas',
    buscaExtra: 'idade ano antigo usado',
  },
  {
    pergunta: 'Trator na estrada está coberto?',
    resposta:
      'Costuma ter restrição. Na Tokio Marine Benfeitorias, só entre frentes de trabalho, até 30 km. A Sompo exclui tráfego em via pública. A Mapfre exige habilitação B, C, D ou E.',
    tema: 'Máquinas',
    buscaExtra: 'rodovia via pública rua cnh asfalto',
  },
  {
    pergunta: 'Quebra de vidro está coberta?',
    resposta:
      'Na Sompo já vem na básica. A Allianz informa que também inclui. Na Mapfre, Porto, Tokio Marine e AXA, é adicional.',
    tema: 'Máquinas',
    buscaExtra: 'vidros cabine parabrisa',
  },
  {
    pergunta: 'Bateu em pedra ou toco: cobre?',
    resposta:
      'A Allianz informa que já inclui colisão com tocos e pedras na básica. Na Tokio Marine e na HDI, é cobertura adicional de obstáculo no solo.',
    tema: 'Máquinas',
    buscaExtra: 'obstáculo buraco tronco',
  },
  {
    pergunta: 'Quanto tempo o seguro paga aluguel de outra máquina?',
    resposta:
      'Porto: no máximo 3 meses. Mapfre e Tokio Marine: até 6 meses, com teto de um sexto do limite por mês. Allianz: parcelas mensais, com carência de 5 dias.',
    tema: 'Máquinas',
    buscaExtra: 'substituta alugar parado',
  },
  {
    pergunta: 'Colheitadeira tem regra especial?',
    resposta:
      'Sim. Na Tokio Marine Benfeitorias, a cláusula de combate a incêndio exige limpeza a cada 6 horas e sistema funcionando. Sem isso, o cliente perde a indenização. A Sompo também tem condições próprias para colheitadeiras.',
    tema: 'Máquinas',
    buscaExtra: 'incêndio fogo limpeza',
  },
  {
    pergunta: 'O operador da máquina está coberto?',
    resposta:
      'A Allianz tem acidentes pessoais do operador, para empregado de 18 a 70 anos. Mapfre e Tokio Marine têm responsabilidade civil do empregador, para morte ou invalidez.',
    tema: 'Máquinas',
    buscaExtra: 'funcionário empregado acidente tratorista',
  },
  {
    pergunta: 'Custeio ou produtividade: qual oferecer?',
    resposta:
      'Custeio protege o dinheiro investido e combina com quem financiou a safra. Produtividade paga a diferença entre o garantido e o colhido, e combina com quem tem bom histórico de colheita.',
    tema: 'Safra',
    buscaExtra: 'diferença modalidade',
  },
  {
    pergunta: 'O que é seguro de receita?',
    resposta:
      'Cobre a produção vezes o preço. Paga se a colheita cair, se o preço cair ou as duas coisas. O da Swiss Re é para soja, com preço da bolsa de Chicago convertido pelo dólar médio do mês anterior.',
    tema: 'Safra',
    buscaExtra: 'faturamento preço soja bolsa',
  },
  {
    pergunta: 'Como se calcula a indenização da safra?',
    resposta:
      'A conta mais comum é (produtividade garantida − obtida) ÷ garantida × limite. Exemplo: garantiu 40 sacas, colheu 30 e o limite é R$ 200.000. A conta é 10 ÷ 40 × 200.000 = R$ 50.000, menos a franquia, se houver.',
    tema: 'Safra',
    buscaExtra: 'fórmula conta cálculo sacas',
  },
  {
    pergunta: 'O que é nível de cobertura?',
    resposta:
      'É o percentual da produtividade esperada que o cliente escolhe garantir. Com 60 sacas esperadas e nível de 70%, garante 42 sacas. Na Mapfre Custeio, o nível vai até 85%.',
    tema: 'Safra',
    buscaExtra: 'percentual garantida esperada',
  },
  {
    pergunta: 'Plantou fora do zoneamento: perde o seguro?',
    resposta:
      'Na prática, sim. Allianz, Tokio Marine, Sombrero, Sompo e Swiss Re tratam o plantio fora do ZARC como exclusão, descumprimento ou critério de recusa.',
    tema: 'Safra',
    buscaExtra: 'zarc época janela plantio',
  },
  {
    pergunta: 'Posso segurar só parte da lavoura?',
    resposta:
      'Tokio Marine e Sompo exigem segurar toda a área plantada da cultura. Em Allianz, Sompo e Swiss Re, área plantada maior que a declarada reduz a indenização.',
    tema: 'Safra',
    buscaExtra: 'área talhão parcial',
  },
  {
    pergunta: 'Área nova ou ex-pastagem é aceita?',
    resposta:
      'Geralmente não. Mapfre exclui o primeiro ano. Sompo, Tokio Marine e Sancor Granizo excluem o primeiro e o segundo. Essor Custeio e Sombrero também excluem área recém-aberta.',
    tema: 'Safra',
    buscaExtra: 'pasto cerrado mata desmatamento abertura',
  },
  {
    pergunta: 'Solo arenoso tem problema?',
    resposta:
      'Tem. Allianz Custeio e Swiss Re Receita não aceitam solo tipo 1. Sombrero exclui área com mais de 50% de solo arenoso. Mapfre exclui seca em propriedade com mais de 70% de solo tipo 1.',
    tema: 'Safra',
    buscaExtra: 'tipo 1 areia argila',
  },
  {
    pergunta: 'Milho com braquiária pode?',
    resposta:
      'A Sombrero aceita milho segunda safra com braquiária. A Fairfax oferecia a cobertura em 2020. A maioria das outras exclui cultura consorciada.',
    tema: 'Safra',
    buscaExtra: 'consórcio safrinha consorciado',
  },
  {
    pergunta: 'Lavoura irrigada tem cobertura de seca?',
    resposta:
      'Tokio Marine Custeio e Sompo Produtividade excluem seca em lavoura irrigada. Swiss Re, Too, Allianz, Essor e Sancor têm exclusões ligadas à falha da irrigação.',
    tema: 'Safra',
    buscaExtra: 'pivô irrigação água',
  },
  {
    pergunta: 'Praga e doença estão cobertas?',
    resposta: 'Não. Todos os produtos de safra consultados excluem pragas e doenças.',
    tema: 'Safra',
    buscaExtra: 'ferrugem lagarta percevejo fungo',
  },
  {
    pergunta: 'O seguro cobre replantio?',
    resposta:
      "Como adicional ou reembolso, em vários. Sancor paga até 75% do limite, a partir de 4 hectares. Swiss Re paga até 25%. A Sombrero reembolsa por chuva, tromba d'água e granizo. O prazo do ZARC precisa ser respeitado.",
    tema: 'Safra',
    buscaExtra: 'replantar não germinou emergência',
  },
  {
    pergunta: 'Precisa de nota fiscal dos insumos?',
    resposta:
      'Guarde todas. A Allianz Custeio exige comprovar 85% do custo. Na Essor Custeio, até 15% do limite dispensa comprovação. Mapfre e Sombrero podem pedir.',
    tema: 'Safra',
    buscaExtra: 'comprovar recibo adubo semente',
  },
  {
    pergunta: 'Existe carência no seguro de safra?',
    resposta:
      'Sim, quase sempre. Vai de 2 a 15 dias e costuma se estender até a planta atingir certa altura, em geral 15 cm. Geada e seca têm prazo maior na Essor e na Sancor: 15 dias.',
    tema: 'Safra',
    buscaExtra: 'começa quando início vigência',
  },
  {
    pergunta: 'Granizo em uva: quem cobre?',
    resposta:
      'Essor e Sancor têm condições para uva. Na Essor, vale para uva de mesa e de vinho, com carência de 2 dias, prorrogável até 70% das plantas brotarem. Há adicional para queda de parreiral.',
    tema: 'Frutas',
    buscaExtra: 'parreira vinho videira',
  },
  {
    pergunta: 'Uva contra geada: quem faz?',
    resposta:
      'A Essor e a Sancor têm geada para uva como cobertura adicional. Na Essor, a carência é de 15 dias.',
    tema: 'Frutas',
    buscaExtra: 'parreira vinho',
  },
  {
    pergunta: 'Granizo em fruta: o que conta como dano?',
    resposta:
      'A perda de qualidade também conta. Na Essor, em caqui, figo, goiaba, manga e pêssego, passar da categoria 1 para a 2 vale 50% de dano, e descarte vale 100%.',
    tema: 'Frutas',
    buscaExtra: 'pomar categoria qualidade maçã',
  },
  {
    pergunta: 'Banana: quem faz seguro?',
    resposta:
      'Pelo guia do Ministério de 2022, Mapfre e Tokio Marine listam banana no seguro de granizo. O risco que mais pesa no bananal é o vento: pergunte se ele entra e se a cobertura vale só para a planta-mãe ou também para a filha. Sompo e Too ofereciam paramétrico para todas as culturas.',
    tema: 'Frutas',
    buscaExtra: 'bananal bananeira vento vendaval',
  },
  {
    pergunta: 'Mandioca (macaxeira): quem faz seguro?',
    resposta:
      'Pelo guia do Ministério de 2022, Allianz, Sancor e Tokio Marine listam mandioca, só no seguro de granizo. Para seca, que é o risco mais comum, consulte o paramétrico da Sompo e da Too, que era oferecido para todas as culturas. Confirme se ainda aceitam.',
    tema: 'Safra',
    buscaExtra: 'macaxeira aipim raiz seca',
  },
  {
    pergunta: 'Tela antigranizo está coberta?',
    resposta:
      'O cultivo protegido da Essor cobre o conserto da tela rompida por granizo e o dano aos frutos.',
    tema: 'Frutas',
    buscaExtra: 'estufa plástico cobertura',
  },
  {
    pergunta: 'Boi que morre de doença está coberto?',
    resposta:
      'Pela tabela do Ministério, Swiss Re cobre doença e Mapfre cobre doença não epidêmica. A lista da Allianz não traz doença. A tabela não tem data: confirme antes.',
    tema: 'Pecuário',
    buscaExtra: 'gado vaca bovino rebanho aftosa',
  },
  {
    pergunta: 'O que é o seguro porteira fechada e o que cobre?',
    resposta:
      'É como o mercado chama o seguro do patrimônio da fazenda em uma apólice só. Na seguradora, aparece como Multirrisco Rural, Patrimonial Rural ou Benfeitorias. A básica cobre incêndio, raio e explosão nas construções e no conteúdo. Máquinas, vendaval, roubo, danos elétricos, responsabilidade civil e lucros cessantes entram se contratados. Plantação em pé, pastagem, animais e praga ficam fora. Comece por Mapfre e Tokio Marine. Nunca prometa que cobre tudo: entregue as exclusões por escrito.',
    tema: 'Fazenda',
    buscaExtra: 'multirrisco patrimonial sede galpão casa de farinha propriedade completa',
    mensagem: MENSAGEM_PORTEIRA_FECHADA,
  },
  {
    pergunta: 'Porteira fechada cobre incêndio na plantação?',
    resposta:
      'Em regra, não. Mapfre e Tokio Marine excluem plantações. O produto colhido e guardado em galpão ou silo pode entrar, se declarado. Ao ar livre fica fora; na Mapfre, silo bolsa é exceção. Para a lavoura em pé, é preciso um seguro agrícola: Mapfre Custeio, Allianz Custeio, Sombrero e Sompo já trazem incêndio na básica, para as culturas que aceitam.',
    tema: 'Fazenda',
    buscaExtra: 'fogo roça lavoura queimada multirrisco',
  },
  {
    pergunta: 'Mandioca (macaxeira): cobre praga e incêndio na roça?',
    resposta:
      'Praga não: todos os produtos de safra consultados excluem. Incêndio na roça de mandioca: nenhum produto confirmado, consulte Tokio Marine, Allianz e Sancor. O que dá para oferecer é o porteira fechada, para casa de farinha, galpão, máquinas e produção guardada.',
    tema: 'Safra',
    buscaExtra: 'aipim fogo doença casa de farinha',
  },
  {
    pergunta: 'O que é o Proagro e o que ele cobre?',
    resposta:
      'Programa do governo ligado ao financiamento de custeio, contratado no banco ou na cooperativa. Cobre seca, chuva excessiva, geada, granizo, ventos, variação de temperatura e praga ou doença sem método viável de controle. Não cobre incêndio de lavoura nem praga comum. Custeio de até R$ 200 mil com recursos controlados, em área do ZARC, deve entrar no Proagro ou em seguro rural que o substitua.',
    tema: 'Subvenção',
    buscaExtra: 'pronaf banco financiamento custeio governo praga',
  },
  {
    pergunta: 'E se o boi fugir e causar acidente?',
    resposta:
      'É responsabilidade civil por fuga de animais, adicional na Mapfre Multirrisco e na Tokio Marine Agro Fazendas. As duas excluem falha no cercamento.',
    tema: 'Fazenda',
    buscaExtra: 'gado estrada batida terceiro vaca solta',
  },
  {
    pergunta: 'Grão armazenado no silo tem seguro?',
    resposta:
      'Sim, como produto estocado, em penhor ou benfeitorias. Na Tokio Marine, fermentação só com umidade de até 13% e termometria. Na Mapfre, produto ao ar livre fica fora, menos em silo bolsa.',
    tema: 'Fazenda',
    buscaExtra: 'armazém estoque soja colhida silo bolsa',
  },
  {
    pergunta: 'Quais seguradoras operaram com subvenção?',
    resposta:
      'Em 2024, da sua carteira: Essor, Mapfre, Allianz, Swiss Re, Sancor, Sompo, Sombrero, Porto, Too, Fairfax e HDI. Tokio Marine e AXA não aparecem na tabela. O credenciamento muda: confirme.',
    tema: 'Subvenção',
    buscaExtra: 'psr lista credenciada',
  },
  {
    pergunta: 'Quanto tempo a seguradora leva para aceitar?',
    resposta:
      'Nos documentos mais antigos, 15 dias, ou 45 quando há subvenção. Em Allianz, AXA, Mapfre Penhor e Tokio Marine Agro Fazendas, o prazo é de 25 dias.',
    tema: 'Contratação',
    buscaExtra: 'proposta aceitação análise',
  },
  {
    pergunta: 'Qual é o prazo para avisar o sinistro?',
    resposta:
      'Imediatamente, em todas. Allianz Custeio e Too fixam 8 dias corridos, e 5 dias após o fim do período para seca e chuva excessiva.',
    tema: 'Sinistro',
    buscaExtra: 'aviso comunicar dias',
  },
  {
    pergunta: 'Em quanto tempo a seguradora paga?',
    resposta:
      'Na maioria, até 30 dias após o último documento. Allianz e Sompo Penhor têm 30 dias para decidir e mais 30 para pagar. No Multirrisco da Mapfre, de 30 a 120 dias.',
    tema: 'Sinistro',
    buscaExtra: 'pagamento indenização demora',
  },
  {
    pergunta: 'O cliente pode colher antes do perito?',
    resposta:
      'Não sem autorização por escrito. Colher antes pode tirar o direito à indenização. Avise o início da colheita com 15 dias de antecedência.',
    tema: 'Sinistro',
    buscaExtra: 'colheita vistoria laudo',
  },
  {
    pergunta: 'Pode consertar a máquina antes da vistoria?',
    resposta:
      'Só com autorização. Sompo, Mapfre, Porto, Essor e AXA proíbem iniciar o conserto antes. A exceção é evitar que o dano piore.',
    tema: 'Sinistro',
    buscaExtra: 'oficina reparo mecânico',
  },
  {
    pergunta: 'O cliente discorda do laudo. E agora?',
    resposta:
      'Conteste rápido e por escrito. Na Sombrero, são 48 horas úteis. Na Swiss Re Multirrisco, 48 horas sem assinar vale como concordância.',
    tema: 'Sinistro',
    buscaExtra: 'perito reinspeção contestar',
  },
  {
    pergunta: 'Incêndio na lavoura ou na máquina: o que fazer?',
    resposta:
      'Registre no Corpo de Bombeiros. Sem isso, Tokio Marine Custeio e Essor Grãos preveem perda do direito. Depois avise a seguradora e guarde fotos e vídeos.',
    tema: 'Sinistro',
    buscaExtra: 'fogo queimada bombeiros',
  },
];
