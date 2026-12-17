{
const root=document.documentElement;
const btn=document.querySelector('.lang');
const titleIt=document.title,descEl=document.querySelector('meta[name=description]'),descIt=descEl?descEl.content:'';
function setLang(l){root.dataset.lang=l;root.lang=l;document.title=l==='en'?(root.dataset.titleEn||titleIt):titleIt;if(descEl)descEl.content=l==='en'?(root.dataset.descEn||descIt):descIt;try{localStorage.setItem('rombo-lang',l)}catch(x){}placePins()}
if(btn)btn.addEventListener('click',()=>setLang(root.dataset.lang==='en'?'it':'en'));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Logo: al passaggio del mouse il rombo scatta avanti e "mangia" la scritta
document.querySelectorAll('.brand').forEach(b=>{b.addEventListener('mouseenter',()=>{if(reduce||b.classList.contains('eat'))return;b.classList.add('eat')});b.querySelector('.word').addEventListener('animationend',()=>b.classList.remove('eat'))});
const io=new IntersectionObserver((es)=>{for(const x of es)if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}},{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>reduce?el.classList.add('in'):io.observe(el));
// Ventaglio: la carta cliccata viene in primo piano
const slots=[...document.querySelectorAll('.fs')];
slots.forEach(s=>{const go=()=>{const on=!s.classList.contains('on');slots.forEach(x=>x.classList.remove('on'));if(on)s.classList.add('on');slots.forEach(x=>x.setAttribute('aria-pressed',x.classList.contains('on')))};s.addEventListener('click',go);s.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}})});
// "Tutto sulle carte": si apre sotto, senza cambiare pagina
document.querySelectorAll('.morebtn').forEach(b=>{const body=document.getElementById(b.getAttribute('aria-controls'));if(!body)return;
  const setOpen=(open,scroll)=>{b.setAttribute('aria-expanded',String(open));body.hidden=!open;if(open){body.querySelectorAll('.rv').forEach(el=>reduce?el.classList.add('in'):io.observe(el));requestAnimationFrame(()=>{dispatchEvent(new Event('resize'));if(scroll)body.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})})}else if(scroll){b.scrollIntoView({block:'center'})}};
  b.addEventListener('click',()=>setOpen(b.getAttribute('aria-expanded')!=='true',true));
  // Dal menu "Le carte" (anche da un'altra pagina) si apre già tutto
  const fromMenu=()=>{if(location.hash==='#carte')setOpen(true,false)};
  fromMenu();addEventListener('hashchange',fromMenu);
  document.querySelectorAll('a[href$="#carte"]').forEach(a=>a.addEventListener('click',()=>setOpen(true,false)))});
// Schede che scorrono di lato: frecce e contatore "1–3 / 11"
document.querySelectorAll('.railwrap').forEach(w=>{const r=w.querySelector('.rail'),p=w.querySelector('.prev'),n=w.querySelector('.next'),c=w.querySelector('.rcount');const items=[...r.children];
  const step=()=>items.length>1?items[1].offsetLeft-items[0].offsetLeft:r.clientWidth;
  const upd=()=>{const s=step(),first=Math.round(r.scrollLeft/s),vis=Math.max(1,Math.round(r.clientWidth/s));const last=Math.min(items.length,first+vis);c.textContent=(last>first+1?(first+1)+'–'+last:String(first+1))+' / '+items.length;p.disabled=r.scrollLeft<4;const end=r.scrollLeft+r.clientWidth>=r.scrollWidth-4;n.disabled=end;r.classList.toggle('end',end)};
  p.addEventListener('click',()=>r.scrollBy({left:-step()*Math.max(1,Math.round(r.clientWidth/step()))}));n.addEventListener('click',()=>r.scrollBy({left:step()*Math.max(1,Math.round(r.clientWidth/step()))}));
  r.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()});
// Numeri sull'anatomia della carta, agganciati alle parti
function placePins(){document.querySelectorAll('.holder').forEach(h=>{const hr=h.getBoundingClientRect();h.querySelectorAll('.pin').forEach(p=>{const t=h.querySelector(p.dataset.at);if(!t)return;const r=t.getBoundingClientRect();p.style.left=(r.left-hr.left+r.width*+p.dataset.ax)+'px';p.style.top=(r.top-hr.top+r.height*+p.dataset.ay)+'px'})})}
setLang(root.dataset.lang==='en'?'en':'it');
addEventListener('resize',placePins);if(document.fonts)document.fonts.ready.then(placePins);addEventListener('load',placePins);
const cards=[...document.querySelectorAll('.card')];
if(cards.length&&!reduce){
  let last=0;
  const point=(ev)=>{last=performance.now();for(const c of cards){const r=c.getBoundingClientRect();const x=Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width));const y=Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height));c.style.setProperty('--mx',(.5+(x-.5)*.8).toFixed(3));c.style.setProperty('--my',(.5+(y-.5)*.8).toFixed(3))}};
  addEventListener('pointermove',point,{passive:true});
  const tick=(t)=>{if(t-last>1600){cards.forEach((c,i)=>{const p=t/1000+i*1.3;c.style.setProperty('--mx',(.5+.32*Math.sin(p*.9)).toFixed(3));c.style.setProperty('--my',(.5+.22*Math.cos(p*.7)).toFixed(3))})}requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}
}
