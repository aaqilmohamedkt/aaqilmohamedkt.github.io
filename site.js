/* Aaqil Mohamed — shared interactions: hero video, 3D social ring, PR showcase, GSAP */
(()=>{
'use strict';
document.documentElement.classList.add('js');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isHome=!document.body.dataset.page;
/* Lazy hero video: poster (hero.webp) paints first; video loads when idle,
   skipped for reduced-motion / Save-Data so mobile stays fast. */
const video=document.querySelector('.hero-video');
if(video&&!reduced&&!(navigator.connection&&navigator.connection.saveData)){
 const start=()=>{if(!video.src){video.src=video.dataset.src;video.load()}const p=video.play();if(p)p.catch(()=>{})};
 video.addEventListener('playing',()=>video.classList.add('playing'),{once:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(video.src)video.play().catch(()=>{})});
 if('requestIdleCallback'in window)requestIdleCallback(start,{timeout:1600});else setTimeout(start,500);
}
/* Project / social logo badges (original emoji marks) */
const logos={'Claude Limit Saver':'⚡','CrowVector':'🐦‍⬛','FollowBack Checker':'🔁','Free Models Universe':'🌌','Founder page':'🖤','Aaqil AI dashboard':'🤖','Menu Scanner':'🍽️','Movie Tinder':'🎬','BFF Side Quest':'🧭','BFF Newsletter':'💌','BazaarKart':'🛍️','Restaurant websites':'🍴','Open-source contributor':'🌿'};
document.querySelectorAll('.card h3').forEach(h=>{const icon=logos[h.textContent.trim()];if(icon&&!h.parentElement.querySelector('.logo')){const s=document.createElement('span');s.className='logo';s.setAttribute('aria-hidden','true');s.textContent=icon;h.before(s)}});
/* Reveal + counters + tilt (sub-pages; home has its own inline copy) */
if(!isHome){
 const count=el=>{const end=+el.dataset.count;if(reduced||!end){if(end)el.textContent=end;return}const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1500);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}}),{threshold:.14});
 document.querySelectorAll('.reveal,[data-count]').forEach(el=>io.observe(el));
 if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduced)document.querySelectorAll('.card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');card.style.transform=`perspective(900px) rotateX(${((.5-y)*9).toFixed(2)}deg) rotateY(${((x-.5)*11).toFixed(2)}deg) translateY(-4px)`});card.addEventListener('pointerleave',()=>card.style.transform='')});
 if(!reduced){const n=innerWidth<640?12:22;for(let i=0;i<n;i++){const s=document.createElement('span');s.className='ember';const z=3+Math.random()*5;s.style.cssText=`left:${Math.random()*100}vw;width:${z}px;height:${z}px;animation-duration:${7+Math.random()*9}s;animation-delay:${-Math.random()*12}s`;document.body.appendChild(s)}}
}
/* Rotating 3D social ring — drag, wheel, touch, auto-rotate, inertia */
document.querySelectorAll('.ring-wrap').forEach(wrap=>{
 const ring=wrap.querySelector('.ring');let rot=0,vel=reduced?0:.14,drag=false,lastX=0,moved=0;
 const render=()=>{ring.style.transform=`rotateX(-9deg) rotateY(${rot}deg)`};
 (function loop(){if(!drag&&!document.hidden){rot+=vel;vel+=(reduced?0:.14-vel)*.012;render()}requestAnimationFrame(loop)})();
 wrap.addEventListener('pointerdown',e=>{drag=true;moved=0;lastX=e.clientX;wrap.classList.add('dragging');wrap.setPointerCapture(e.pointerId)});
 wrap.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lastX;lastX=e.clientX;moved+=Math.abs(dx);rot+=dx*.32;vel=dx*.32;render()});
 const end=()=>{drag=false;wrap.classList.remove('dragging')};
 wrap.addEventListener('pointerup',end);wrap.addEventListener('pointercancel',end);
 wrap.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();rot-=e.deltaX*.12;vel=-e.deltaX*.02;render()}},{passive:false});
 wrap.addEventListener('click',e=>{if(moved>9){e.preventDefault();e.stopPropagation()}},true);
});
/* Horizontal PR showcase — drag to scroll (native swipe/scroll too) */
document.querySelectorAll('.pr-scroll').forEach(el=>{
 let drag=false,startX=0,startL=0,moved=0;
 el.addEventListener('pointerdown',e=>{drag=true;moved=0;startX=e.clientX;startL=el.scrollLeft;el.classList.add('dragging')});
 el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-startX;moved=Math.max(moved,Math.abs(dx));el.scrollLeft=startL-dx});
 const end=()=>{drag=false;el.classList.remove('dragging')};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('pointerleave',end);
 el.addEventListener('click',e=>{if(moved>9){e.preventDefault();e.stopPropagation()}},true);
 el.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&el.scrollWidth>el.clientWidth){const atStart=el.scrollLeft<=0&&e.deltaY<0,atEnd=el.scrollLeft>=el.scrollWidth-el.clientWidth-1&&e.deltaY>0;if(!atStart&&!atEnd){e.preventDefault();el.scrollLeft+=e.deltaY}}},{passive:false});
});
/* GSAP + ScrollTrigger entrance for ring / PR cards / headings */
if(!reduced){
 const load=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
 const go=()=>load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js').then(()=>load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js')).then(()=>{
  gsap.registerPlugin(ScrollTrigger);
  if(!isHome){gsap.from('nav',{y:-46,opacity:0,duration:.9,ease:'power3.out'});gsap.from('.page-hero > *',{y:44,opacity:0,duration:1,stagger:.09,ease:'power3.out',clearProps:'opacity'})}
  gsap.utils.toArray('.pr-card').forEach((c,i)=>gsap.from(c,{y:56,opacity:0,rotateY:-14,duration:.8,delay:(i%4)*.08,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 94%'}}));
  gsap.utils.toArray('.ring-wrap').forEach(w=>gsap.from(w,{scale:.86,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:w,start:'top 90%'}}));
 }).catch(()=>{});
 if('requestIdleCallback'in window)requestIdleCallback(go,{timeout:2200});else setTimeout(go,600);
 /* Smooth page transitions */
 if(!isHome)document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;e.preventDefault();document.body.style.transition='opacity .32s ease,transform .32s ease';document.body.style.opacity='0';document.body.style.transform='translateY(10px)';setTimeout(()=>location.href=a.href,330)});
}
})();

/* ---- Effects layer ---- */
(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* Scroll progress bar */
const bar=document.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
const onScroll=()=>{const h=document.documentElement;const max=h.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`};
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* Kinetic marquee after the hero */
const hero=document.querySelector('.hero,.page-hero');
if(hero&&!document.querySelector('.marquee')){const m=document.createElement('div');m.className='marquee';m.setAttribute('aria-hidden','true');const words='FOUNDER ✦ BUILDER ✦ OPEN SOURCE ✦ 107 MERGED PRS ✦ MYSTIC FALLS ✦ KERALA ✦ AI TOOLS ✦ RUST ✦ ';m.innerHTML=`<div class="marquee-track"><span>${words.repeat(2)}</span><span>${words.repeat(2)}</span></div>`;hero.after(m)}
/* Morphing SVG blob backdrop */
if(!reduced){const b=document.createElementNS('http://www.w3.org/2000/svg','svg');b.setAttribute('viewBox','0 0 200 200');b.classList.add('blob');b.setAttribute('aria-hidden','true');b.innerHTML='<path d="M45,-62C58,-52,68,-36,72,-18C76,0,74,20,64,36C54,52,36,64,16,69C-4,74,-28,72,-45,60C-62,48,-72,26,-73,3C-74,-20,-66,-44,-50,-57C-34,-70,-10,-72,8,-70C26,-68,32,-72,45,-62Z" transform="translate(100 100)"/>';document.body.appendChild(b);let t=0;(function morph(){t+=.008;b.style.transform=`rotate(${Math.sin(t)*24}deg) scale(${1+Math.sin(t*1.4)*.16},${1+Math.cos(t*1.1)*.2})`;requestAnimationFrame(morph)})()}
/* Skeleton shimmer until load, then blur-up image reveal */
document.querySelectorAll('.media-panel').forEach(p=>p.classList.add('skeleton'));
addEventListener('load',()=>document.querySelectorAll('.skeleton').forEach(p=>setTimeout(()=>p.classList.remove('skeleton'),350)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18});
document.querySelectorAll('.blur-up').forEach(el=>io.observe(el));
/* Lightbox */
const lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Image preview');lb.innerHTML='<img alt="">';document.body.appendChild(lb);
lb.addEventListener('click',()=>lb.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
document.querySelectorAll('[data-lightbox]').forEach(el=>el.addEventListener('click',()=>{lb.querySelector('img').src=el.dataset.lightbox;lb.querySelector('img').alt=el.alt||'Hero image';lb.classList.add('open')}));
/* Hover-play videos (desktop), tap toggles on touch */
document.querySelectorAll('video[data-hover-play]').forEach(v=>{const play=()=>{if(!v.src&&v.dataset.src){v.src=v.dataset.src;v.load()}v.play().catch(()=>{})};v.closest('.media-panel,div')?.addEventListener('pointerenter',()=>{if(fine)play()});v.closest('.media-panel,div')?.addEventListener('pointerleave',()=>{if(fine)v.pause()});v.addEventListener('click',()=>v.paused?play():v.pause())});
/* Custom cursor + magnetic buttons (desktop only) */
if(fine&&!reduced){const dot=document.createElement('div');dot.className='cursor-dot';const ring=document.createElement('div');ring.className='cursor-ring';document.body.append(dot,ring);let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x-3}px,${y-3}px)`},{passive:true});(function cur(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.transform=`translate(${rx-ring.offsetWidth/2}px,${ry-ring.offsetHeight/2}px)`;requestAnimationFrame(cur)})();document.querySelectorAll('a,button,.card,.ring-item').forEach(el=>{el.addEventListener('pointerenter',()=>ring.classList.add('grow'));el.addEventListener('pointerleave',()=>ring.classList.remove('grow'))});document.querySelectorAll('.cta a,nav .navlinks a').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')})}
/* Split-text reveal on section headings */
document.querySelectorAll('h2').forEach(h=>{if(h.children.length)return;h.innerHTML=[...h.textContent].map(c=>`<span class="split-char">${c===' '?'&nbsp;':c}</span>`).join('')});
/* Lenis smooth scroll + GSAP scrollytelling (lazy, graceful fallback) */
if(reduced)return;
const load=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
const boot=async()=>{
 try{
  if(!window.gsap)await load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js');
  if(!window.ScrollTrigger)await load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js');
  gsap.registerPlugin(ScrollTrigger);
  try{await load('https://unpkg.com/lenis@1.1.14/dist/lenis.min.js');if(window.Lenis){const lenis=new Lenis({lerp:.09,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();lenis.scrollTo(target,{offset:-84})}}))}}catch(e){}
  gsap.utils.toArray('h2 .split-char').length&&gsap.utils.toArray('h2').forEach(h=>gsap.from(h.querySelectorAll('.split-char'),{y:26,opacity:0,rotateX:-70,stagger:.035,duration:.7,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 90%'}}));
  gsap.to('.hero-bg,.hero-video',{yPercent:14,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom top',scrub:1.2}});
  gsap.to('.moon',{y:180,x:-40,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom top',scrub:1.4}});
  if(hero)gsap.to(hero,{opacity:.25,y:-50,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:1}});
  gsap.utils.toArray('.expand-video').forEach(v=>gsap.fromTo(v,{scale:.84,clipPath:'inset(8% 10% 8% 10% round 32px)'},{scale:1,clipPath:'inset(0% 0% 0% 0% round 24px)',ease:'none',scrollTrigger:{trigger:v,start:'top 92%',end:'top 32%',scrub:1}}));
  gsap.utils.toArray('.bigstat').forEach(s=>gsap.fromTo(s,{scale:.94},{scale:1,ease:'none',scrollTrigger:{trigger:s,start:'top 95%',end:'top 45%',scrub:1}}));
  /* Horizontal PR scroll-jacking on desktop; native drag/swipe on mobile */
  if(innerWidth>900)document.querySelectorAll('.pr-section').forEach(sec=>{const track=sec.querySelector('.pr-scroll');if(!track)return;ScrollTrigger.create({trigger:sec,start:'top 18%',end:'+='+(track.scrollWidth-track.clientWidth+400),pin:true,scrub:1,anticipatePin:1,onUpdate:self=>{track.scrollLeft=self.progress*(track.scrollWidth-track.clientWidth)}})});
 }catch(e){}
};
if('requestIdleCallback'in window)requestIdleCallback(boot,{timeout:2600});else setTimeout(boot,800);
})();
