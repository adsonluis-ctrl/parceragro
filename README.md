# Parcer Agro

Site de consulta sobre seguro agro: dúvidas, onde cotar, comparador, seguradoras, sinistro e glossário.

HTML, CSS e JavaScript puros. Não precisa instalar nada: abra o `index.html`.

## Pastas

| Caminho | O que tem |
| --- | --- |
| `index.html` | Estrutura da página: topo, busca, menus e rodapé |
| `dados/` | **Todo o conteúdo do site. É aqui que você atualiza.** |
| `css/base.css` | Cores, textos, topo, menus e rodapé |
| `css/componentes.css` | Botões, filtros, cartões, faixas e listas |
| `css/paginas.css` | Estilo próprio de cada página |
| `js/busca.js` | Busca, sinônimos e relevância |
| `js/componentes.js` | Pedaços de HTML reaproveitados |
| `js/paginas.js` | Montagem de cada página |
| `js/app.js` | Navegação e cliques |
| `img/` | Logos e fotos |

## Como atualizar

- **Nova dúvida:** copie um bloco em `dados/duvidas.js` e troque os textos. O filtro por tema se ajusta sozinho.
- **Novo produto:** copie um bloco em `dados/produtos.js`. O nome em `seguradora` precisa ser igual ao de `dados/seguradoras.js`.
- **Trocar uma foto:** substitua o arquivo em `img/fotos/` e mantenha o nome.
- **Mudar uma cor:** edite as variáveis no começo de `css/base.css`.
- **A busca não acha uma palavra:** inclua em `buscaExtra`, na dúvida, ou em `SINONIMOS`, no `js/busca.js`.

## Publicar no GitHub Pages

Envie a pasta `agro` inteira para o repositório do portal. O site abre em `/parcerportal/agro/`.

## Fotos

Algumas licenças exigem citar o autor. Mantenha os créditos do rodapé e atualize a lista se trocar uma foto.
