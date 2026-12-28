// CONFIGURAÇÕES: altere aqui links e cardápio
const zap='https://wa.me/5511980928771?text=';
const LINKS={
 whatsapp:zap+encodeURIComponent('Olá! Vim pelo site do Terraço Nordestino.'),
 cardapio:zap+encodeURIComponent('Olá! Gostaria de consultar o cardápio.'), // troque pelo PDF/delivery
 instagram:'https://www.instagram.com/terraco.nordestino.1007/',
 rota:'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('Estrada do Alvarenga, 1007, São Paulo - SP, 04474-340'),
 avaliacoes:'https://www.google.com/search?q='+encodeURIComponent('Restaurante Terraço Nordestino Estrada do Alvarenga avaliações')
};
// Pratos: vêm de cardapio.js (gerado no admin.html). Use index.html?previa para ver o rascunho.
let PRATOS=window.PRATOS||[];
if(location.search.includes('previa'))try{PRATOS=JSON.parse(localStorage.getItem('pratos'))||PRATOS}catch(e){}
const CATS=['Entradas e petiscos','Pratos principais','Grill','Acompanhamentos','Bebidas','Coquetéis'];
const esc=v=>String(v||'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('[data-link]').forEach(a=>{a.href=LINKS[a.dataset.link];a.target='_blank';a.rel='noopener'});
const head=$('header'),nav=$('nav'),menu=$('#menu');
const solid=()=>head.classList.toggle('solid',scrollY>30||nav.classList.contains('open'));
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);solid()};
addEventListener('scroll',solid);solid();
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
const show=c=>{$$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===c));
 $('#items').innerHTML=PRATOS.filter(i=>i.categoria===c).map(i=>`<article>${i.foto?`<img src="${esc(i.foto)}" alt="${esc(i.nome)}">`:''}<div><b>${esc(i.nome)}</b><br>${esc(i.descricao)}</div><strong>${esc(i.preco)}</strong></article>`).join('')||`Opções de ${c.toLowerCase()} aguardando confirmação.`};
CATS.forEach(c=>{const b=document.createElement('button');b.textContent=c;b.onclick=()=>show(c);$('#tabs').append(b)});show(CATS[0]);
const box=$('#box'),big=box.querySelector('img'),fotos=$$('.grid img');let g=0;
const open=i=>{g=(i+fotos.length)%fotos.length;big.src=fotos[g].src;big.alt=fotos[g].alt;box.open||box.showModal()};
fotos.forEach((f,i)=>f.parentElement.onclick=()=>open(i));
box.onclick=e=>{const d=e.target.dataset.go;if(d==='0'||e.target===box)box.close();else if(d)open(g+Number(d))};
box.onkeydown=e=>{if(e.key==='ArrowLeft')open(g-1);if(e.key==='ArrowRight')open(g+1)};
// Trechos de avaliações do Google (texto copiado do perfil do restaurante)
// Estrelas: acrescente a nota (1 a 5) como terceiro item. Ex.: ["Nome","Texto",5]. Sem nota, nada aparece.
const AVALIACOES=[
 [
  "Eduardo Carvalho",
  "Atendimento sensacional. Ótima gastronomia. Lugar muito bem localizado e extremamente aconchegante.",
  5
 ],
 [
  "Rosiris Aguiar",
  "Experiência maravilhosa! Além da comida, que estava deliciosa, todo o atendimento foi impecável.",
  5
 ],
 [
  "Elisabete Souza",
  "Atendimento perfeito, comida deliciosa e ambiente agradável. Amei!",
  5
 ],
 [
  "Lucas Rodrigues",
  "Muita qualidade, preço justo e comida sem miséria. Vale a pena demais.",
  5
 ],
 [
  "Isabella Cristina",
  "Ambiente sempre limpo e organizado, atendimento sempre rápido e educado.",
  5
 ],
 [
  "Vanessa Roquim",
  "Excelente espaço, atendimento, preços e comida de dar água na boca.",
  5
 ],
 [
  "Sabrina dos Santos Rocha",
  "Ótimo ambiente, lindo e perfeito para aniversário",
  5
 ],
 [
  "Priscila Rocha Vicente",
  "…ambiente familiar, tranquilo, música boa... recomendo!",
  5
 ],
 [
  "Carlos Silva",
  "Tudo perfeito !!! Do atendimento ao filé de tilápia que serve duas pessoas muito bem!!",
  5
 ],
 [
  "Rogério Cesar",
  "Local excelente pra ir com amigos, família e casal",
  5
 ],
 [
  "Vanderleia Fernandes da Silva",
  "…fomos muito bem atendidos, os pratos são fartos…",
  5
 ],
 [
  "Mazinha Couto",
  "Limpeza, excelente comida e atendimento. Pratos fartos e bom preço",
  5
 ],
 [
  "Katia Cristina Rodrigues",
  "Comida excelente, ambiente limpo e aconchegante.",
  5
 ],
 [
  "Lar Encantado dos Fantoches",
  "Boas porções, preço justo e ótimo atendimento! Voltarei mais vezes",
  5
 ],
 [
  "Luiz Matos",
  "…a comida é muito saborosa e o ambiente é de boa. Recomendo.",
  5
 ],
 [
  "Estela Moreira",
  "Super recomendo, porções bem servidas e deliciosas",
  5
 ],
 [
  "Tiago Novais",
  "Pratos e porções excelente, ambiente bem familiar e música ao vivo.",
  5
 ],
 [
  "Tiago T. Oliveira",
  "Lugar muito bom, ótimo atendimento e comida maravilhosa.",
  5
 ],
 [
  "Michel Peris",
  "local tranquilo refeição bem servida em um tempo rápido.",
  5
 ],
 [
  "Alex Cruz",
  "Restaurante aconchegante, comida boa e excelente atendimento.",
  5
 ]
];
// Carrossel contínuo: a lista é duplicada para dar a volta sem salto
const cards=oculto=>AVALIACOES.map(([n,x,e])=>`<figure${oculto?' aria-hidden="true"':''}><p>“${esc(x)}”</p>${e?`<div class="stars" role="img" aria-label="${e} de 5 estrelas">${'★'.repeat(e)+'☆'.repeat(5-e)}</div>`:''}<cite><b>${esc(n)}</b>, no Google</cite></figure>`).join('');
$('#reviews').innerHTML=`<div class="track" aria-label="Avaliações de clientes"><div class="fita">${cards(false)}${cards(true)}</div></div>`;
const tr=$('.track'),solta=()=>tr.classList.remove('segura');
tr.onpointerdown=()=>tr.classList.add('segura');
['pointerup','pointercancel','blur','dragend'].forEach(ev=>addEventListener(ev,solta));
tr.oncontextmenu=e=>e.preventDefault();

// Fumaça da feijoada: fios de vapor que serpenteiam, abrem e somem
(()=>{const cv=$('#fumaca');if(!cv||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=cv.getContext('2d');
const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,248,238,.5)');r.addColorStop(.5,'rgba(255,248,238,.16)');r.addColorStop(1,'rgba(255,248,238,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
const FIOS=[[.38,0,1],[.47,2,1.25],[.56,4,.9],[.64,1,.75]],N=90;
(function roda(ms){const W=cv.clientWidth,H=cv.clientHeight,T=(ms||0)/1000;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}c.clearRect(0,0,W,H);
for(const[bx,f,forca]of FIOS)for(let i=0;i<N;i++){const v=(i/N+T*.075+f*.13)%1,onda=Math.sin(v*9-T*1.3+f)*.045*v+Math.sin(v*17-T*2.1+f*3)*.018*v,d=W*(.022+v*v*.13),pulso=.6+.4*Math.sin((v-T*.075)*14+f);
c.globalAlpha=Math.sin(v*Math.PI)**1.4*.2*forca*pulso;c.drawImage(s,(bx+onda)*W-d/2,H*(.92-v*.86)-d/2,d,d*1.5)}
requestAnimationFrame(roda)})()})();
