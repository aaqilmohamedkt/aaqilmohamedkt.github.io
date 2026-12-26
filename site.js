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
