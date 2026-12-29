const pages=[...document.querySelectorAll('.page')];
const nav=document.getElementById('nav');
const menu=document.getElementById('menu-button');
function route(){
  const hash=decodeURIComponent(location.hash.slice(1))||'home';
  const [page,part]=hash.split('/');
  const current=pages.find(p=>p.id===page)||pages[0];
  pages.forEach(p=>p.hidden=p!==current);
  nav.querySelectorAll('a').forEach(a=>{let active=a.getAttribute('href')==='#'+current.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.querySelectorAll('.socialnav a,.anchor-tabs a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+hash));
  nav.classList.remove('open');menu.setAttribute('aria-expanded','false');
  const titles={home:'에버그린테크 | EVERGREEN TECH',company:'회사 소개 | 에버그린테크',business:'사업 분야 | 에버그린테크',social:'사회공헌 | 에버그린테크',contact:'문의하기 | 에버그린테크'};
  document.title=titles[current.id];
  requestAnimationFrame(()=>{if(part&&current.querySelector('#'+CSS.escape(part)))current.querySelector('#'+CSS.escape(part)).scrollIntoView({behavior:'smooth',block:'start'});else window.scrollTo({top:0,behavior:'instant'})});
}
window.addEventListener('hashchange',route);route();
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')});
const font=document.getElementById('font-toggle');font.title='글자 크기 확대/기본';
try{if(localStorage.getItem('evergreen-font')==='large'){document.documentElement.classList.add('large');font.setAttribute('aria-pressed','true')}}catch{}
font.addEventListener('click',()=>{const large=document.documentElement.classList.toggle('large');font.setAttribute('aria-pressed',String(large));try{localStorage.setItem('evergreen-font',large?'large':'normal')}catch{}});
const topButton=document.getElementById('to-top');window.addEventListener('scroll',()=>topButton.classList.toggle('show',window.scrollY>400),{passive:true});topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Silent, looping home video. Pause on other pages and respect reduced motion.
(function(){
 const video=document.getElementById('hero-video');
 const toggle=document.getElementById('hero-video-toggle');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let userPaused=reduced.matches;
 video.muted=true;
 function update(){
   const paused=video.paused;
   toggle.setAttribute('aria-pressed',String(paused));
   toggle.setAttribute('aria-label',paused?'배경 영상 재생':'배경 영상 일시정지');
   toggle.innerHTML=paused?'<span aria-hidden="true">▶</span> 영상 재생':'<span aria-hidden="true">Ⅱ</span> 영상 일시정지';
 }
 function sync(){
   if(document.getElementById('home').hidden||document.hidden||userPaused){video.pause();update();return;}
   video.play().catch(update);
 }
 toggle.addEventListener('click',()=>{userPaused=!video.paused;sync();});
 video.addEventListener('play',update);
 video.addEventListener('pause',update);
 video.addEventListener('error',()=>{toggle.hidden=true;});
 window.addEventListener('hashchange',sync);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',()=>{userPaused=reduced.matches;sync();});
 sync();
})();
