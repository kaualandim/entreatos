# ENTREATOS

> Uma história leva a outra.

O Entreatos é um protótipo acadêmico de descoberta de entretenimento. O site reúne filmes, séries e animes em um catálogo para que o usuário possa pesquisar, explorar gêneros, conhecer produções e guardar títulos em uma lista pessoal. Não é um serviço de streaming e não reproduz vídeos.

## Tecnologias

- **HTML5:** estrutura semântica, navegação, formulários e diálogos.
- **CSS3:** identidade visual, temas, cartões, carrossel e responsividade.
- **JavaScript puro:** catálogo, pesquisa, filtros, favoritos, recomendações, modais e controles de acessibilidade.
- **LocalStorage:** favoritos, preferências visuais e cadastro demonstrativo com hash de senha e salt, mantido neste navegador.
- **SessionStorage:** mantém o perfil conectado durante a sessão atual do navegador.
- **Google Fonts:** famílias Manrope e DM Sans.
- **TMDB Image CDN:** origem de alguns pôsteres remotos utilizados como referência visual. O projeto não utiliza a API de dados do TMDB nem requer chave de API.

## Estrutura dos arquivos

```text
Entreatos/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    └── posterinterestelar.webp
```

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta no Visual Studio Code.
3. Abra `index.html` no navegador ou utilize a extensão Live Server.
4. Para visualizar os pôsteres remotos, é necessária conexão com a internet. Se uma imagem não carregar, o cartão mantém uma capa alternativa estilizada.

Não há dependências para instalar nem backend para iniciar.

## Funcionalidades

- Catálogo de filmes, séries e animes cadastrado em um array de objetos no `script.js`.
- Pesquisa por título, gênero, formato e descrição.
- Filtros por formato e gênero, com opção para limpar os filtros.
- Carrossel horizontal de destaques com controles anterior/próximo e rolagem por teclado.
- Cartões com pôster, ano, gênero e acesso aos detalhes.
- Modal de detalhes com opção de favoritar.
- Lista pessoal de favoritos salva no LocalStorage.
- Recomendações demonstrativas por clima/humor.
- Painel de acessibilidade com tema claro/escuro, tamanho de texto e alto contraste.
- Preferências visuais persistidas no navegador.
- Navegação responsiva com menu para telas menores.
- Formulário de contato com validação local.
- Cadastro e login demonstrativos funcionais neste navegador: o cadastro registra e-mail e hash da senha; o login confere os dados e mantém a sessão ativa.

## Como adicionar uma produção

No começo de `script.js`, localize o array `catalogItems` e adicione um objeto seguindo este modelo:

```js
{
  title: 'Nome da produção',
  type: 'Filme', // Filme, Série ou Anime
  year: 2025,
  genre: 'Aventura',
  moods: ['leve', 'emocionante'],
  description: 'Uma breve sinopse escrita para apresentar a produção.',
  poster: 'https://endereco-da-imagem/poster.jpg',
  featured: true // opcional: inclui no carrossel de destaques
}
```

Use uma imagem que corresponda à produção e confira se o endereço funciona. Se não houver pôster disponível, remova a propriedade `poster`: o cartão mostrará uma capa alternativa. Não reutilize a imagem de uma produção em outra.

## Acessibilidade e usabilidade

Foram incluídos link para pular ao conteúdo, landmarks semânticos, labels, textos alternativos para imagens carregadas, foco visível, operação por teclado, mensagens de estado, controles com nomes acessíveis, modais com fechamento por Escape e contenção básica de foco, preferência por movimento reduzido, ajuste de texto e temas com variáveis CSS.

O projeto é um protótipo acadêmico e **não possui certificação de conformidade WCAG**. Ainda são necessários testes completos com leitores de tela, auditoria automatizada e manual de contraste em todos os estados, zoom/reflow, navegação integral por teclado e dispositivos reais. O alto contraste é um recurso complementar e não substitui esses testes.

## Limitações conhecidas

- O catálogo é estático e mantido manualmente no JavaScript; não há API de catálogo ou banco de dados.
- Parte dos pôsteres depende de imagens remotas e de conexão com a internet. O fallback evita que a ausência de uma imagem quebre o cartão.
- O carrossel é uma faixa horizontal com controles de rolagem, não um slideshow automático.
- Favoritos e preferências ficam somente no navegador utilizado.
- Login/cadastro funciona apenas localmente neste navegador. Não existe servidor, banco de dados remoto nem autenticação segura de produção; o hash local pode ser apagado ao limpar os dados do navegador.
- A opção “Esqueceu a senha?” informa a limitação: recuperação por e-mail exige backend e serviço de envio, que não fazem parte deste protótipo.
- O formulário apenas valida os dados no navegador e não envia mensagens.
- Recomendações por humor são demonstrativas e usam os dados cadastrados manualmente.

## Créditos
- Pôster de Stranger Things: arte promocional disponibilizada no portfólio da BLT Communications (https://www.bltomato.com/project/stranger-things).
 de imagens

Alguns pôsteres são servidos pelo CDN de imagens do The Movie Database (TMDB). As imagens pertencem aos respectivos titulares. Entreatos é um projeto acadêmico independente, não afiliado, endossado ou certificado pelo TMDB. Consulte https://www.themoviedb.org/ e https://developer.themoviedb.org/docs/image-basics para informações sobre imagens e atribuição. Outros direitos permanecem com seus respectivos titulares.

## Projeto acadêmico

Desenvolvido para a disciplina Desenvolvimento de Interfaces — 2/2026. O objetivo é demonstrar fundamentos de HTML, CSS, JavaScript, UI/UX, usabilidade e acessibilidade em uma interface de descoberta de entretenimento.



## Créditos
- Pôster de Stranger Things: arte promocional disponibilizada no portfólio da BLT Communications (https://www.bltomato.com/project/stranger-things).
 das imagens

Os pôsteres são carregados de fontes externas e podem depender de conexão com a internet. Entre as fontes consultadas estão IMP Awards (Stranger Things), The Last of Us Wiki (arte promocional de The Last of Us) e Cinema King (pôster de Coraline). As imagens permanecem pertencentes aos respectivos titulares.


### Correção de pôster — Stranger Things

O endereço do pôster de *Stranger Things* foi atualizado para uma imagem hospedada no CDN de imagens do TMDB (`image.tmdb.org`), substituindo o endereço anterior que não carregava corretamente no GitHub Pages. A imagem depende de conexão com a internet.
