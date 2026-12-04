# ENTREATOS

> Uma história leva a outra.  
> One story leads to another.

**[Português](#português) | [English](#english)**

---

# Português

## Sobre o projeto

O **Entreatos** é um protótipo acadêmico de descoberta de entretenimento. A plataforma reúne filmes, séries e animes em um catálogo interativo, permitindo que os usuários pesquisem, explorem gêneros, conheçam produções e salvem seus títulos favoritos em uma lista pessoal.

O projeto foi desenvolvido com foco em interface, experiência do usuário, usabilidade e acessibilidade.

> O Entreatos não é um serviço de streaming e não reproduz vídeos. Seu objetivo é facilitar a descoberta de produções audiovisuais.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura semântica, navegação, formulários e diálogos. |
| CSS3 | Identidade visual, temas, cartões, carrossel e responsividade. |
| JavaScript | Catálogo, pesquisa, filtros, favoritos, recomendações, modais e acessibilidade. |
| LocalStorage | Armazenamento de favoritos, preferências visuais e cadastro demonstrativo com hash de senha e salt. |
| SessionStorage | Gerenciamento da sessão atual do perfil conectado. |
| Google Fonts | Fontes Manrope e DM Sans. |
| TMDB Image CDN | Hospedagem de alguns pôsteres utilizados como referência visual. |

O projeto utiliza JavaScript puro, sem frameworks ou bibliotecas externas para sua lógica principal. Não utiliza a API de dados do TMDB e não exige chave de API.

## Funcionalidades

- **Catálogo interativo:** reúne filmes, séries e animes cadastrados manualmente.
- **Pesquisa:** permite buscar produções por título, gênero, formato e descrição.
- **Filtros:** possibilita filtrar o catálogo por formato e gênero.
- **Carrossel de destaques:** apresenta produções selecionadas com controles de navegação.
- **Detalhes das produções:** exibe informações sobre cada título em uma janela modal.
- **Favoritos:** permite salvar e remover produções de uma lista pessoal.
- **Recomendações por humor:** apresenta sugestões demonstrativas de acordo com o humor selecionado.
- **Acessibilidade:** disponibiliza tema claro e escuro, ajuste de tamanho do texto e alto contraste.
- **Preferências persistentes:** mantém favoritos e configurações visuais no navegador.
- **Design responsivo:** adapta a navegação e os componentes a diferentes tamanhos de tela.
- **Formulário de contato:** realiza validação local dos campos.
- **Cadastro e login demonstrativos:** permite criar um perfil e entrar com as credenciais cadastradas no navegador.

### Sistema de login

O sistema de cadastro e login funciona localmente no navegador:

- O cadastro registra nome, e-mail e hash da senha com salt no LocalStorage.
- O login verifica as credenciais cadastradas.
- A sessão do perfil conectado é mantida no SessionStorage.
- A opção **"Esqueceu a senha?"** informa que a recuperação por e-mail não está disponível nesta versão.

Esse sistema é destinado à demonstração acadêmica e não substitui uma solução de autenticação com backend.

## Estrutura do projeto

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

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão Live Server.
4. Navegue pelo catálogo e explore as funcionalidades.

**Requisitos:**
- Navegador moderno com suporte a HTML5, CSS3 e JavaScript.
- Conexão com a internet para carregar fontes e pôsteres hospedados externamente.

Não é necessário instalar dependências ou iniciar um servidor backend.

## Como adicionar uma produção

As produções estão cadastradas em um array de objetos chamado `catalogItems`, localizado no arquivo `script.js`.

Para adicionar um novo título, inclua um objeto seguindo este modelo:

```javascript
{
    title: 'Nome da produção',
    type: 'Filme', // Filme, Série ou Anime
    year: 2025,
    genre: 'Aventura',
    moods: ['leve', 'emocionante'],
    description: 'Uma breve sinopse para apresentar a produção.',
    poster: 'https://endereco-da-imagem/poster.jpg',
    featured: true
}
```

A propriedade `featured` é opcional e indica se a produção deve aparecer no carrossel de destaques.

Utilize uma imagem correspondente à produção e verifique se o endereço está funcionando. Caso não exista um pôster disponível, a propriedade `poster` pode ser removida. Nesse caso, o cartão utilizará uma capa alternativa estilizada.

## Acessibilidade e usabilidade

O projeto inclui recursos e práticas voltados à melhoria da experiência de navegação:

- Link para pular diretamente ao conteúdo principal.
- Elementos semânticos e landmarks de navegação.
- Labels e textos alternativos para imagens.
- Indicadores visíveis de foco.
- Operação por teclado.
- Mensagens de estado e controles com nomes acessíveis.
- Fechamento de modais pela tecla Escape.
- Contenção básica de foco nos modais.
- Respeito à preferência por movimento reduzido.
- Ajuste do tamanho do texto.
- Temas visuais controlados por variáveis CSS.

**Nota:** o Entreatos é um protótipo acadêmico e não possui certificação de conformidade com as diretrizes WCAG. Ainda são necessários testes completos com leitores de tela, auditorias automatizadas e manuais de contraste, zoom, reflow, navegação por teclado e dispositivos reais.

O recurso de alto contraste é complementar e não substitui uma avaliação completa de acessibilidade.

## Limitações conhecidas

- O catálogo é estático e mantido manualmente no JavaScript.
- Não existe integração com uma API de catálogo ou banco de dados remoto.
- Alguns pôsteres dependem de fontes externas e de conexão com a internet.
- O sistema de fallback apresenta uma capa alternativa quando uma imagem não carrega.
- O carrossel funciona como uma faixa horizontal com controles de rolagem, sem reprodução automática.
- Favoritos e preferências ficam armazenados somente no navegador utilizado.
- O cadastro e login são demonstrativos e funcionam localmente. Não existe servidor ou autenticação de produção.
- O hash local da senha não transforma o sistema em uma solução de autenticação segura. Os dados podem ser apagados ao limpar o armazenamento do navegador.
- A recuperação de senha por e-mail não está implementada. A opção "Esqueceu a senha?" apenas informa essa limitação.
- O formulário de contato valida os dados no navegador, mas não envia mensagens.
- As recomendações por humor são demonstrativas e utilizam informações cadastradas manualmente.

## Créditos e direitos de imagem

- **Stranger Things:** arte promocional disponibilizada no portfólio da [BLT Communications](https://www.bltomato.com/project/stranger-things).
- **The Movie Database (TMDB):** alguns pôsteres são carregados pelo CDN de imagens do TMDB. O projeto não utiliza sua API de dados.

As imagens pertencem aos seus respectivos titulares. O Entreatos é um projeto acadêmico independente, sem afiliação, endosso ou certificação do TMDB.

Para mais informações:
- [The Movie Database](https://www.themoviedb.org/)
- [TMDB — Image Basics](https://developer.themoviedb.org/docs/image-basics)

## Projeto acadêmico

Desenvolvido para a disciplina **Desenvolvimento de Interfaces — 2º semestre de 2026**.

O objetivo do projeto é demonstrar conhecimentos e práticas de HTML, CSS, JavaScript, UI/UX, usabilidade e acessibilidade por meio de uma interface de descoberta de entretenimento.

---

# English

## About the project

**Entreatos** is an academic entertainment discovery prototype. The platform brings together movies, TV shows, and anime in an interactive catalog, allowing users to search, explore genres, discover productions, and save their favorite titles to a personal list.

The project was developed with a focus on interface design, user experience, usability, and accessibility.

> Entreatos is not a streaming service and does not play videos. Its purpose is to make discovering audiovisual productions easier.

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure, navigation, forms, and dialogs. |
| CSS3 | Visual identity, themes, cards, carousel, and responsive layouts. |
| JavaScript | Catalog, search, filters, favorites, recommendations, modals, and accessibility controls. |
| LocalStorage | Stores favorites, visual preferences, and demo account data with a password hash and salt. |
| SessionStorage | Manages the currently connected profile's session. |
| Google Fonts | Manrope and DM Sans typefaces. |
| TMDB Image CDN | Hosts some posters used as visual references. |

The project uses vanilla JavaScript, with no frameworks or external libraries for its main functionality. It does not use the TMDB data API and does not require an API key.

## Features

- **Interactive catalog:** includes manually registered movies, TV shows, and anime.
- **Search:** find productions by title, genre, format, and description.
- **Filters:** filter the catalog by format and genre.
- **Featured carousel:** displays selected productions with navigation controls.
- **Production details:** displays information about each title in a modal window.
- **Favorites:** save and remove productions from a personal list.
- **Mood-based recommendations:** provides demo suggestions based on the selected mood.
- **Accessibility controls:** includes light and dark themes, text size adjustment, and high contrast.
- **Persistent preferences:** saves favorites and visual settings in the browser.
- **Responsive design:** adapts navigation and components to different screen sizes.
- **Contact form:** performs client-side field validation.
- **Demo registration and login:** allows users to create a profile and sign in using credentials stored in the browser.

### Login system

The registration and login system works locally in the browser:

- Registration stores the user's name, email, and password hash with salt in LocalStorage.
- Login checks the registered credentials.
- The connected profile's session is maintained using SessionStorage.
- The **"Forgot password?"** option explains that email-based password recovery is not available in this version.

This system is intended for academic demonstration and is not a replacement for a backend-based authentication solution.

## Project structure

```text
Entreatos/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    └── posterinterestelar.webp
```

## How to run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` directly in your browser or use the Live Server extension.
4. Browse the catalog and explore its features.

**Requirements:**
- A modern browser with HTML5, CSS3, and JavaScript support.
- An internet connection to load externally hosted fonts and posters.

No dependencies need to be installed, and no backend server is required.

## How to add a production

Productions are stored in an array of objects called `catalogItems`, located in `script.js`.

To add a new title, insert an object using the following structure:

```javascript
{
    title: 'Production title',
    type: 'Movie', // Movie, Series, or Anime
    year: 2025,
    genre: 'Adventure',
    moods: ['light', 'exciting'],
    description: 'A short synopsis introducing the production.',
    poster: 'https://image-address/poster.jpg',
    featured: true
}
```

The `featured` property is optional and determines whether the production appears in the featured carousel.

Use an image that matches the production and make sure its URL works. If no poster is available, you can remove the `poster` property. In that case, the card will display a stylized fallback cover.

## Accessibility and usability

The project includes features and practices intended to improve the browsing experience:

- Skip-to-content link.
- Semantic elements and navigation landmarks.
- Form labels and alternative text for images.
- Visible focus indicators.
- Keyboard navigation.
- Status messages and accessible control names.
- Modal closing with the Escape key.
- Basic focus containment within modals.
- Support for reduced-motion preferences.
- Text size adjustment.
- Visual themes controlled through CSS variables.

**Note:** Entreatos is an academic prototype and has not been certified as WCAG-compliant. Further testing is required, including screen reader testing, automated audits, manual contrast checks, zoom and reflow evaluation, full keyboard navigation, and testing on real devices.

The high-contrast option is a complementary feature and does not replace a complete accessibility assessment.

## Known limitations

- The catalog is static and manually maintained in JavaScript.
- There is no integration with a catalog API or remote database.
- Some posters rely on external image sources and an internet connection.
- The fallback system displays an alternative cover when an image fails to load.
- The carousel is a horizontal scrolling section with navigation controls, not an autoplay slideshow.
- Favorites and preferences are stored only in the browser being used.
- Registration and login are local demonstrations. There is no server or production authentication system.
- The local password hash does not make the system a secure production authentication solution. Stored data may be erased when browser storage is cleared.
- Email-based password recovery is not implemented. The "Forgot password?" option only explains this limitation.
- The contact form validates information in the browser but does not send messages.
- Mood-based recommendations are demonstrations based on manually registered information.

## Credits and image rights

- **Stranger Things:** promotional artwork featured in the [BLT Communications portfolio](https://www.bltomato.com/project/stranger-things).
- **The Movie Database (TMDB):** some posters are loaded through the TMDB image CDN. The project does not use its data API.

All images remain the property of their respective rights holders. Entreatos is an independent academic project and is not affiliated with, endorsed, or certified by TMDB.

For more information:
- [The Movie Database](https://www.themoviedb.org/)
- [TMDB — Image Basics](https://developer.themoviedb.org/docs/image-basics)

## Academic project

Developed for the **Interface Development course — 2nd semester of 2026**.

The project's goal is to demonstrate knowledge and practices in HTML, CSS, JavaScript, UI/UX, usability, and accessibility through an entertainment discovery interface.

---

**Entreatos — Uma história leva a outra.**  
**Entreatos — One story leads to another.**
