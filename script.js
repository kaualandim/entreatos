// ENTREATOS — JavaScript organizado por funcionalidades.
// Para adicionar um título, inclua um novo objeto em catalogItems.
const catalogItems = [
  {title:'Interestelar',type:'Filme',year:2014,genre:'Ficção científica',moods:['reflexivo','emocionante'],description:'Uma equipe atravessa os limites do espaço em busca de um futuro para a humanidade.',poster:'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',featured:true},
  {title:'A Origem',type:'Filme',year:2010,genre:'Ficção científica',moods:['tenso','reflexivo'],description:'Um especialista em invadir sonhos recebe uma missão que desafia a realidade.',poster:'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',featured:true},
  {title:'Parasita',type:'Filme',year:2019,genre:'Suspense',moods:['tenso','reflexivo'],description:'Duas famílias de realidades opostas se aproximam em uma trama cheia de camadas.',poster:'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',featured:true},
  {title:'Duna: Parte Dois',type:'Filme',year:2024,genre:'Ficção científica',moods:['emocionante','sombrio'],description:'Paul Atreides une forças aos Fremen e encara o destino que se desenha em Arrakis.',poster:'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',featured:true},
  {title:'O Grande Hotel Budapeste',type:'Filme',year:2014,genre:'Comédia',moods:['engracado','leve'],description:'As aventuras excêntricas de um concierge e seu jovem aprendiz em um hotel europeu.',poster:'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',featured:true},
  {title:'O Show de Truman',type:'Filme',year:1998,genre:'Drama',moods:['reflexivo','leve'],description:'Um homem começa a desconfiar que sua vida perfeita esconde uma grande encenação.',poster:'https://cdn.posteritati.com/posters/000/000/071/595/the-truman-show-md-web.jpg',featured:true},
  {title:'Garota Exemplar',type:'Filme',year:2014,genre:'Suspense',moods:['tenso','sombrio'],description:'O desaparecimento de uma mulher transforma um casamento em um mistério público.',poster:'https://cdn.posteritati.com/posters/000/000/050/625/gone-girl-md-web.jpg'},
  {title:'Pequena Miss Sunshine',type:'Filme',year:2006,genre:'Drama',moods:['engracado','emocionante'],description:'Uma família improvável cruza o país em uma viagem divertida e afetuosa.',poster:'https://images.moviebuff.com/0d18a065-3bf1-4af8-b7e3-b8899227c3c1?w=1000'},
  {title:'O Castelo Animado',type:'Anime',year:2004,genre:'Fantasia',moods:['leve','emocionante'],description:'Uma jovem é transformada por uma maldição e encontra abrigo em um castelo mágico.',poster:'https://image.tmdb.org/t/p/w500/6pZgH10jhpToPcf0uvyTCPFhWpI.jpg',featured:true},
  {title:'A Viagem de Chihiro',type:'Anime',year:2001,genre:'Fantasia',moods:['reflexivo','emocionante'],description:'Chihiro entra em um mundo fantástico e precisa encontrar coragem para salvar sua família.',poster:'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg'},
  {title:'Your Name',type:'Anime',year:2016,genre:'Romance',moods:['emocionante','leve'],description:'Dois jovens que nunca se encontraram começam misteriosamente a trocar de corpos.',poster:'https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg'},
  {title:'Akira',type:'Anime',year:1988,genre:'Ficção científica',moods:['sombrio','tenso'],description:'Em uma Neo-Tóquio futurista, um poder extraordinário ameaça mudar tudo.',poster:'https://image.tmdb.org/t/p/w500/neZ0ykEsPqxamsX6o5QNUFILQrz.jpg'},
  {title:'One Piece',type:'Anime',year:1999,genre:'Aventura',moods:['emocionante','leve'],description:'Luffy reúne uma tripulação e parte em busca do lendário tesouro One Piece.',poster:'https://i.pinimg.com/736x/be/ef/6f/beef6fdc70c5c549a5ad42a09b6fc36d.jpg',featured:true},
  {title:'Death Note',type:'Anime',year:2006,genre:'Suspense',moods:['tenso','sombrio'],description:'Um estudante encontra um caderno sobrenatural e passa a desafiar os limites da justiça.',poster:'https://image.tmdb.org/t/p/w500/iigTJJskR1PcjjXqxdyJwVB3BoU.jpg'},
  {title:'Ruptura',type:'Série',year:2022,genre:'Ficção científica',moods:['tenso','reflexivo'],description:'Funcionários passam por um procedimento que separa suas memórias pessoais e profissionais.',poster:'https://image.tmdb.org/t/p/w500/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg',featured:true},
  {title:'Breaking Bad',type:'Série',year:2008,genre:'Drama',moods:['tenso','sombrio'],description:'Um professor de química toma decisões extremas após receber um diagnóstico difícil.',poster:'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'},
  {title:'Stranger Things',type:'Série',year:2016,genre:'Fantasia',moods:['tenso','emocionante'],description:'O desaparecimento de um garoto revela experiências secretas e uma dimensão assustadora.',poster:'https://bltwebassets.azureedge.net/production/projects/stranger-things/audio-visual/b220b8ac-906a-46aa-b1c2-1f496e2cf37f.png'},
  {title:'Dark',type:'Série',year:2017,genre:'Suspense',moods:['sombrio','reflexivo'],description:'O desaparecimento de crianças conecta famílias e segredos ao longo de gerações.',poster:'https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg'},
  {title:'The Office',type:'Série',year:2005,genre:'Comédia',moods:['engracado','leve'],description:'O cotidiano absurdo e afetuoso dos funcionários de uma empresa de papel.',poster:'https://images.plex.tv/photo?scale=1&size=large-1280&url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2Fdg9e5fPRRId8PoBE0F6jl5y85Eu.jpg'},
  {title:'The Last of Us',type:'Série',year:2023,genre:'Drama',moods:['sombrio','emocionante'],description:'Em um mundo devastado, duas pessoas atravessam uma jornada de sobrevivência e afeto.',poster:'https://static.wikia.nocookie.net/thelastofus/images/3/37/The_Last_of_Us_Official_Key_Art.jpg/revision/latest/scale-to-width-down/1200?cb=20230220034629'},
  {title:'Arcane',type:'Série',year:2021,genre:'Animação',moods:['emocionante','sombrio'],description:'Duas irmãs seguem caminhos opostos em cidades divididas por poder e desigualdade.',poster:'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg'},
  {title:'Oppenheimer',type:'Filme',year:2023,genre:'Drama',moods:['reflexivo','tenso'],description:'A trajetória do físico que liderou o desenvolvimento da primeira bomba atômica.',poster:'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg'},
  {title:'Tudo em Todo o Lugar ao Mesmo Tempo',type:'Filme',year:2022,genre:'Ficção científica',moods:['engracado','reflexivo'],description:'Uma mulher comum descobre que precisa atravessar realidades para salvar o multiverso.',poster:'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg'},
  {title:'Coraline',type:'Filme',year:2009,genre:'Fantasia',moods:['sombrio','reflexivo'],description:'Uma garota encontra uma versão aparentemente perfeita de sua casa, com um segredo inquietante.',poster:'https://cinemaking.ocnk.net/data/cinemaking/product/20220624_cdf756.jpg'},
  {title:'O Serviço de Entregas da Kiki',type:'Anime',year:1989,genre:'Aventura',moods:['leve','emocionante'],description:'Uma jovem bruxa inicia sua vida independente em uma cidade à beira-mar.',poster:'https://filmartgallery.com/cdn/shop/files/Kikis-Delivery-Service-Vintage-Movie-Poster-Original_548fbae1_5000x.jpg?v=1771944574'}
];

const $ = selector => document.querySelector(selector);
const catalogGrid=$('#catalogGrid'),favoritesGrid=$('#favoritesGrid'),featuredTrack=$('#featuredTrack');
const FAVORITES_KEY='entreatos-favorites-v2';
let favoriteTitles=JSON.parse(localStorage.getItem(FAVORITES_KEY)||'[]');
let activeType='todos';
let activeItem=null;
let lastFocusedElement=null;

function posterMarkup(item){
  const safeTitle=item.title.replaceAll('\"','&quot;');
  const image=item.poster?`<img src="${item.poster}" alt="Pôster de ${safeTitle}" loading="lazy" decoding="async" onload="this.closest('.poster-frame').classList.add('poster-loaded')" onerror="this.closest('.poster-frame').classList.remove('poster-loaded');this.remove()">`:'';
  return `<div class="poster-frame"><div class="poster-fallback" aria-hidden="true">${item.title}<small>${item.type} · ${item.year}</small></div>${image}<span class="poster-badge">${item.type}</span></div>`;
}

function cardMarkup(item){
  const favorite=favoriteTitles.includes(item.title);
  return `<article class="catalog-card media-card">${posterMarkup(item)}<h3>${item.title}</h3><p class="media-meta">${item.year} · ${item.genre}</p><div class="card-actions"><button class="small-action" type="button" data-details="${item.title.replaceAll('"','&quot;')}">Detalhes</button><button class="small-action ${favorite?'is-favorite':''}" type="button" data-favorite="${item.title.replaceAll('"','&quot;')}" aria-pressed="${favorite}" aria-label="${favorite?'Remover':'Adicionar'} ${item.title} ${favorite?'dos':'aos'} favoritos">${favorite?'♥ Salvo':'♡ Salvar'}</button></div></article>`;
}
function renderCatalog(){
  const term=$('#catalogSearch').value.trim().toLocaleLowerCase('pt-BR');
  const genre=$('#genreFilter').value;
  const filtered=catalogItems.filter(item=>{
    const text=`${item.title} ${item.genre} ${item.description} ${item.type}`.toLocaleLowerCase('pt-BR');
    return (activeType==='todos'||item.type===activeType)&&(genre==='todos'||item.genre===genre)&&text.includes(term);
  });
  catalogGrid.innerHTML=filtered.map(cardMarkup).join('');
  $('#catalogCount').textContent=`${filtered.length} ${filtered.length===1?'produção encontrada':'produções encontradas'}`;
  $('#emptyMessage').hidden=filtered.length>0;
}
function renderFavorites(){
  const items=catalogItems.filter(item=>favoriteTitles.includes(item.title));
  favoritesGrid.innerHTML=items.map(cardMarkup).join('');
  $('#favoritesEmpty').hidden=items.length>0;
}
function renderFeatured(){
  featuredTrack.innerHTML=catalogItems.filter(item=>item.featured).map(item=>`<article class="media-card">${posterMarkup(item)}<h3>${item.title}</h3><p class="media-meta">${item.year} · ${item.genre}</p><button class="small-action" type="button" data-details="${item.title.replaceAll('"','&quot;')}">Conhecer história ↗</button></article>`).join('');
}
function saveFavorites(){localStorage.setItem(FAVORITES_KEY,JSON.stringify(favoriteTitles));}
function toggleFavorite(title){favoriteTitles=favoriteTitles.includes(title)?favoriteTitles.filter(name=>name!==title):[...favoriteTitles,title];saveFavorites();renderCatalog();renderFavorites();renderFeatured();if(activeItem?.title===title)updateDetailsFavorite();}
function openDetails(title,trigger){
  const item=catalogItems.find(entry=>entry.title===title);if(!item)return;
  activeItem=item;lastFocusedElement=trigger||document.activeElement;
  $('#detailsType').textContent=`${item.type} · ${item.year}`;$('#detailsTitle').textContent=item.title;$('#detailsMeta').textContent=item.genre;$('#detailsDescription').textContent=item.description;
  const poster=$('#detailsPoster');poster.style.backgroundImage=item.poster?`url("${item.poster}")`:'';poster.textContent=item.title;
  updateDetailsFavorite();$('#detailsModal').hidden=false;document.body.classList.add('modal-open');$('#detailsModal').querySelector('.modal-close').focus();
}
function updateDetailsFavorite(){const button=$('#detailsFavorite'),saved=favoriteTitles.includes(activeItem.title);button.textContent=saved?'♥ Remover da minha lista':'♡ Adicionar à minha lista';button.setAttribute('aria-pressed',String(saved));}
function closeModal(id){const modal=$(id);modal.hidden=true;document.body.classList.remove('modal-open');if(lastFocusedElement?.isConnected)lastFocusedElement.focus();lastFocusedElement=null;}
document.addEventListener('click',event=>{
  const details=event.target.closest('[data-details]');if(details){openDetails(details.dataset.details,details);return;}
  const favorite=event.target.closest('[data-favorite]');if(favorite){toggleFavorite(favorite.dataset.favorite);return;}
  if(event.target.closest('[data-close-details]')){closeModal('#detailsModal');return;}
  if(event.target.closest('[data-close-account]')){closeModal('#accountModal');return;}
});
$('#detailsFavorite').addEventListener('click',()=>{if(activeItem){toggleFavorite(activeItem.title);updateDetailsFavorite();}});
$('#catalogSearch').addEventListener('input',renderCatalog);$('#genreFilter').addEventListener('change',renderCatalog);
document.querySelectorAll('.filter-chip').forEach(button=>button.addEventListener('click',()=>{activeType=button.dataset.type;document.querySelectorAll('.filter-chip').forEach(chip=>{const active=chip===button;chip.classList.toggle('active',active);chip.setAttribute('aria-pressed',String(active));});renderCatalog();}));
$('#clearFilters').addEventListener('click',()=>{$('#catalogSearch').value='';$('#genreFilter').value='todos';activeType='todos';document.querySelectorAll('.filter-chip').forEach(chip=>{const active=chip.dataset.type==='todos';chip.classList.toggle('active',active);chip.setAttribute('aria-pressed',String(active));});renderCatalog();});
function searchCatalog(term){$('#catalogSearch').value=term;renderCatalog();$('#catalogo').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
$('#quickSearchForm').addEventListener('submit',event=>{event.preventDefault();searchCatalog($('#quickSearch').value);});
$('#carouselPrev').addEventListener('click',()=>featuredTrack.scrollBy({left:-220,behavior:'smooth'}));$('#carouselNext').addEventListener('click',()=>featuredTrack.scrollBy({left:220,behavior:'smooth'}));

// Recomendações simples por humor, usando apenas os dados cadastrados no catálogo.
document.querySelectorAll('[data-mood]').forEach(button=>button.addEventListener('click',()=>{const selected=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(selected));}));
$('#discoverButton').addEventListener('click',()=>{
  const moods=[...document.querySelectorAll('[data-mood][aria-pressed="true"]')].map(button=>button.dataset.mood);
  const result=$('#discoveryResult');
  if(!moods.length){result.hidden=false;result.innerHTML='<p>Escolha pelo menos um clima para receber uma sugestão.</p>';return;}
  const matches=catalogItems.filter(item=>item.moods?.some(mood=>moods.includes(mood)));
  const pick=matches[Math.floor(Math.random()*matches.length)]||catalogItems[Math.floor(Math.random()*catalogItems.length)];
  result.hidden=false;result.innerHTML=`<p class="eyebrow">SUA PRÓXIMA DESCOBERTA</p><h3>${pick.title}</h3><p>${pick.type} · ${pick.year} · ${pick.genre}</p><p>${pick.description}</p><button class="small-action" type="button" data-details="${pick.title.replaceAll('"','&quot;')}">Ver detalhes ↗</button>`;
});

// Painel de acessibilidade e preferências persistentes.
const accessPanel=$('#accessibilityPanel');
function openAccess(){lastFocusedElement=document.activeElement;accessPanel.hidden=false;$('#accessibilityClose').focus();}
function closeAccess(){accessPanel.hidden=true;if(lastFocusedElement?.isConnected)lastFocusedElement.focus();lastFocusedElement=null;}
$('#accessibilityOpen').addEventListener('click',openAccess);$('#footerAccess').addEventListener('click',openAccess);$('#accessibilityClose').addEventListener('click',closeAccess);
function applyTheme(theme){document.body.classList.toggle('light-theme',theme==='light');localStorage.setItem('entreatos-theme',theme);}
$('#themeDark').addEventListener('click',()=>applyTheme('dark'));$('#themeLight').addEventListener('click',()=>applyTheme('light'));
let fontLevel=Number(localStorage.getItem('entreatos-font-level')||1);fontLevel=Math.max(0,Math.min(2,fontLevel));
function applyFont(){document.documentElement.style.setProperty('--font-scale',[1,1.08,1.16][fontLevel]);localStorage.setItem('entreatos-font-level',String(fontLevel));}
$('#fontIncrease').addEventListener('click',()=>{fontLevel=Math.min(2,fontLevel+1);applyFont();});$('#fontDecrease').addEventListener('click',()=>{fontLevel=Math.max(0,fontLevel-1);applyFont();});$('#fontReset').addEventListener('click',()=>{fontLevel=0;applyFont();});
const contrastButton=$('#contrastToggle');function applyContrast(value){document.body.classList.toggle('high-contrast',value);contrastButton.setAttribute('aria-pressed',String(value));contrastButton.textContent=value?'Desativar alto contraste':'Ativar alto contraste';localStorage.setItem('entreatos-high-contrast',String(value));}
contrastButton.addEventListener('click',()=>applyContrast(!document.body.classList.contains('high-contrast')));
applyTheme(localStorage.getItem('entreatos-theme')||'dark');applyFont();applyContrast(localStorage.getItem('entreatos-high-contrast')==='true');

// Menu compacto para telas menores.
$('#mobileMenuToggle').addEventListener('click',()=>{const menu=$('#mainMenu'),open=menu.classList.toggle('open');$('#mobileMenuToggle').setAttribute('aria-expanded',String(open));});
$('#mainMenu').querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{$('#mainMenu').classList.remove('open');$('#mobileMenuToggle').setAttribute('aria-expanded','false');}));

// Formulário de contato: validação local, sem envio para servidor.
$('#contactForm').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.checkValidity()){form.reportValidity();return;}$('#contactFeedback').textContent='Tudo certo! Os campos foram validados. Como este é um protótipo, a mensagem não foi enviada.';form.reset();});

// Autenticação demonstrativa no navegador (sem servidor/backend).
// As senhas não são salvas em texto puro: guardamos um hash com salt no localStorage.
const ACCOUNTS_KEY='entreatos-demo-accounts-v1';
let accountMode='login',profile=JSON.parse(sessionStorage.getItem('entreatos-demo-profile')||'null');
function getAccounts(){try{return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)||'{}');}catch{return {};}}
function saveAccounts(accounts){localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(accounts));}
function updateAccountButton(){$('#accountOpen').textContent=profile?`Olá, ${profile.name}`:'Entrar';}
function setAccountMode(mode){accountMode=mode;const register=mode==='register';$('#accountNameField').hidden=!register;$('#accountName').required=register;$('#accountPassword').autocomplete=register?'new-password':'current-password';$('#accountPassword').value='';$('#accountPasswordLabel').textContent='Senha';$('#loginTab').classList.toggle('active',!register);$('#registerTab').classList.toggle('active',register);$('#loginTab').setAttribute('aria-pressed',String(!register));$('#registerTab').setAttribute('aria-pressed',String(register));$('#accountSubmit').textContent=register?'Criar perfil':'Entrar';$('#accountFeedback').textContent='';}
async function hashPassword(password,salt){const bytes=new TextEncoder().encode(`${salt}:${password}`);const digest=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(digest)].map(byte=>byte.toString(16).padStart(2,'0')).join('');}
function createSalt(){const bytes=crypto.getRandomValues(new Uint8Array(16));return [...bytes].map(byte=>byte.toString(16).padStart(2,'0')).join('');}
function startProfile(account){profile={name:account.name,email:account.email};sessionStorage.setItem('entreatos-demo-profile',JSON.stringify(profile));$('#accountPassword').value='';$('#accountForm').hidden=true;$('#accountLogout').hidden=false;$('#accountTitle').textContent=`Olá, ${profile.name}!` ;$('#accountFeedback').textContent='Login realizado! Seu perfil está ativo nesta sessão.';updateAccountButton();}
$('#loginTab').addEventListener('click',()=>setAccountMode('login'));$('#registerTab').addEventListener('click',()=>setAccountMode('register'));
$('#forgotPassword').addEventListener('click',()=>{setAccountMode('login');$('#accountFeedback').textContent='A recuperação por e-mail precisa de um servidor e envio de mensagens, recursos que esta versão demonstrativa não possui. Seus perfis ficam salvos apenas neste navegador.';});
$('#accountOpen').addEventListener('click',()=>{lastFocusedElement=document.activeElement;$('#accountForm').hidden=Boolean(profile);$('#accountLogout').hidden=!profile;$('#accountTitle').textContent=profile?`Olá, ${profile.name}!`:'Entre no Entreatos.';$('#accountFeedback').textContent=profile?'Você está conectado nesta sessão.':'';$('#accountModal').hidden=false;document.body.classList.add('modal-open');$('#accountModal').querySelector('.modal-close').focus();});
$('#accountForm').addEventListener('submit',async event=>{event.preventDefault();const form=event.currentTarget;if(!form.checkValidity()){form.reportValidity();return;}const email=$('#accountEmail').value.trim().toLowerCase();const password=$('#accountPassword').value;const accounts=getAccounts();const submit=$('#accountSubmit');submit.disabled=true;submit.textContent='Aguarde...';$('#accountFeedback').textContent='';try{if(!crypto?.subtle)throw new Error('Seu navegador não oferece o recurso de segurança necessário. Abra o site em um navegador atualizado.');if(accountMode==='register'){const name=$('#accountName').value.trim();if(accounts[email]){throw new Error('Já existe um perfil com esse e-mail neste navegador. Entre nele ou use outro e-mail.');}const salt=createSalt();accounts[email]={name,email,salt,passwordHash:await hashPassword(password,salt)};saveAccounts(accounts);startProfile(accounts[email]);}else{const account=accounts[email];if(!account){throw new Error('Não encontramos um perfil com esse e-mail neste navegador. Clique em “Criar perfil” para se cadastrar.');}const hash=await hashPassword(password,account.salt);if(hash!==account.passwordHash)throw new Error('Senha incorreta. Confira sua senha e tente novamente.');startProfile(account);}}catch(error){$('#accountFeedback').textContent=error.message||'Não foi possível concluir. Tente novamente.';}finally{submit.disabled=false;submit.textContent=accountMode==='register'?'Criar perfil':'Entrar';}});
$('#accountLogout').addEventListener('click',()=>{profile=null;sessionStorage.removeItem('entreatos-demo-profile');$('#accountForm').reset();$('#accountForm').hidden=false;$('#accountLogout').hidden=true;setAccountMode('login');$('#accountTitle').textContent='Você saiu do perfil.';$('#accountFeedback').textContent='Até a próxima visita!';updateAccountButton();});
updateAccountButton();

// Tecla Escape fecha o painel ou a janela aberta. Tab permanece dentro dos diálogos.
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    if(!$('#detailsModal').hidden)closeModal('#detailsModal');else if(!$('#accountModal').hidden)closeModal('#accountModal');else if(!accessPanel.hidden)closeAccess();
  }
  const modal=!$('#accountModal').hidden?$('#accountModal'):(!$('#detailsModal').hidden?$('#detailsModal'):null);
  if(modal&&event.key==='Tab'){
    const focusable=[...modal.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href],[tabindex="0"]')].filter(el=>!el.hidden&&el.getClientRects().length);
    if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
  if(!accessPanel.hidden&&event.key==='Tab'){
    const focusable=[...accessPanel.querySelectorAll('button:not([disabled])')];const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});

// Preenche o filtro de gênero com os gêneros realmente presentes no catálogo.
[...new Set(catalogItems.map(item=>item.genre))].sort((a,b)=>a.localeCompare(b,'pt-BR')).forEach(genre=>{const option=document.createElement('option');option.value=genre;option.textContent=genre;$('#genreFilter').append(option);});
renderCatalog();renderFavorites();renderFeatured();
