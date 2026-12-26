/* Aaqil Mohamed — minimal fast interactions. No GSAP/Lenis: native IO + CSS transforms only.
   Rust/WASM note: a WASM particle/counter module would add download+instantiate cost larger
   than this whole file; minimal JS is the faster choice here. Three.js stays lazy on Home. */
(()=>{
'use strict';
document.documentElement.classList.add('js');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const FAST_VIDEO='damon-bw-side-hero-loop-web.mp4';
/* Swap heavy media for fast assets + Damon avatar/brand (replaces heart logo) */
document.querySelectorAll('video').forEach(v=>{v.poster='hero2.webp';if(v.dataset.src)v.dataset.src=FAST_VIDEO;if(v.src&&v.src.includes('mystic-falls'))v.src=FAST_VIDEO});
document.querySelectorAll('img[data-lightbox]').forEach(img=>{img.src='hero2.webp';img.dataset.lightbox='hero2.webp'});
const brand=document.querySelector('.brand');
if(brand){brand.innerHTML='<img src="damon.jpg" alt="" width="34" height="34" decoding="async"> Aaqil Mohamed'}
const avatar=document.querySelector('.avatar');
if(avatar)avatar.innerHTML='<img src="damon.jpg" alt="Damon Salvatore" width="104" height="104" decoding="async">';
/* Fast hero video: 885KB, poster first, idle start, pause when hidden */
const video=document.querySelector('.hero-video');
if(video&&!reduced&&!(navigator.connection&&navigator.connection.saveData)){
 const start=()=>{if(!video.src){video.src=FAST_VIDEO;video.load()}video.play().catch(()=>{})};
 video.addEventListener('playing',()=>video.classList.add('playing'),{once:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(video.src)video.play().catch(()=>{})});
 if('requestIdleCallback'in window)requestIdleCallback(start,{timeout:1400});else setTimeout(start,450);
}
/* Social logos: original marks via Simple Icons CDN (with graceful fallback) */
const social=[['github.com','github'],['x.com','x'],['linkedin.com','linkedin'],['instagram.com','instagram'],['threads.net','threads'],['reddit.com','reddit']];
function socialLogo(a,box){const hit=social.find(([d])=>a.href.includes(d));if(!hit||!box)return false;const img=document.createElement('img');img.src=`https://cdn.simpleicons.org/${hit[1]}/ffffff`;img.alt='';img.width=27;img.height=27;img.loading='lazy';img.decoding='async';img.onerror=()=>{img.remove()};box.textContent='';box.appendChild(img);return true}
document.querySelectorAll('.ring-item').forEach(a=>socialLogo(a,a.querySelector('.logo')));
/* Project logos: custom inline SVG per project */
const svg=inner=>`<svg viewBox="0 0 24 24" fill="none" stroke="#f2f2f2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const projectLogos={
 'Claude Limit Saver':svg('<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" fill="rgba(255,255,255,.22)"/>'),
 'CrowVector':svg('<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="8" r="2.2"/><circle cx="10" cy="18" r="2.2"/><path d="M7 7l10 .6M6.4 8l2.4 7.6M17.4 10l-5.6 6"/>'),
 'FollowBack Checker':svg('<path d="M4 7h13M13 3l4 4-4 4M20 17H7M11 13l-4 4 4 4"/>'),
 'Free Models Universe':svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/>'),
 'Aaqil AI dashboard':svg('<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M14 17h6M17 14v6"/>'),
 'Menu Scanner':svg('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>'),
 'Movie Tinder':svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4"/>'),
 'BFF Side Quest':svg('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2z" fill="rgba(255,255,255,.22)"/>'),
 'BFF Newsletter':svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>'),
 'BazaarKart':svg('<path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>'),
 'Restaurant websites':svg('<path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 10v11M17 3c-1.8 1.6-2.6 4-2.6 6.4 0 2 .9 3.1 2.6 3.1V21M17 3v9.5"/>'),
 'Open-source contributor':svg('<circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="8" r="2.4"/><path d="M6 8.4v7.2M18 10.4c0 4.4-7.5 3.4-10 6"/>')};
document.querySelectorAll('.card h3').forEach(h=>{
 const card=h.closest('.card'),name=h.textContent.trim();
 let box=card.querySelector('.logo');
 if(name==='Founder page'){if(!box){box=document.createElement('span');box.className='logo';h.before(box)}box.innerHTML='<img src="damon.jpg" alt="" width="48" height="48" style="width:100%;height:100%;object-fit:cover;border-radius:14px">';return}
 if(card.href&&socialLogo(card,box))return;
 const icon=projectLogos[name];if(!icon)return;
 if(!box){box=document.createElement('span');box.className='logo';box.setAttribute('aria-hidden','true');h.before(box)}
 box.innerHTML=icon;
});
/* Premium buttons: ripple + magnetic (desktop, rAF-throttled) */
document.querySelectorAll('.cta a,.btn,nav .navlinks a').forEach(el=>{
 el.addEventListener('pointerdown',e=>{const r=el.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;el.appendChild(s);setTimeout(()=>s.remove(),600)});
 if(fine&&!reduced&&el.closest('.cta')){let raf=0;el.addEventListener('pointermove',e=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.16}px,${(e.clientY-r.top-r.height/2)*.26-2}px)`})});el.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);el.style.transform=''})}
});
/* Marquee + theme collage strip */
const hero=document.querySelector('.hero,.page-hero');
if(hero&&!document.querySelector('.marquee')){const m=document.createElement('div');m.className='marquee';m.setAttribute('aria-hidden','true');const w='FOUNDER ✦ BUILDER ✦ OPEN SOURCE ✦ 107 MERGED PRS ✦ MYSTIC FALLS ✦ KERALA ✦ AI TOOLS ✦ RUST ✦ ';m.innerHTML=`<div class="marquee-track"><span>${w.repeat(2)}</span><span>${w.repeat(2)}</span></div>`;hero.after(m);
 if(document.body.dataset.page!=='contact'){const t=document.createElement('figure');t.className='theme-strip reveal';t.innerHTML='<img src="theme.jpg" alt="Mystic Falls theme collage" loading="lazy" decoding="async" data-lightbox="theme.jpg">';m.after(t)}}
/* Progress bar (passive, rAF) */
const bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);let ticking=false;
addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;ticking=false})},{passive:true});
/* Reveal + counters + blur-up */
const count=el=>{if(el.dataset.done)return;el.dataset.done=1;const end=+el.dataset.count;if(reduced||!end){if(end)el.textContent=end;return}const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1300);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll?.('[data-count]').forEach(count);if(e.target.dataset?.count)count(e.target);io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -4% 0px'});
document.querySelectorAll('.reveal,.blur-up,[data-count]').forEach(el=>io.observe(el));
/* Light tilt (desktop only) */
if(fine&&!reduced)document.querySelectorAll('.card').forEach(card=>{let raf=0;card.addEventListener('pointermove',e=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg) translateY(-4px)`})});card.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);card.style.transform=''})});
/* 3D social ring: drag / wheel / auto-rotate, pauses off-screen */
document.querySelectorAll('.ring-wrap').forEach(wrap=>{
 const ring=wrap.querySelector('.ring');let rot=0,vel=reduced?0:.12,drag=false,lastX=0,moved=0,visible=true;
 new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(wrap);
 const render=()=>ring.style.transform=`rotateX(-8deg) rotateY(${rot}deg)`;render();
 (function loop(){if(visible&&!drag&&!document.hidden){rot+=vel;vel+=(reduced?0:.12-vel)*.015;render()}requestAnimationFrame(loop)})();
 wrap.addEventListener('pointerdown',e=>{drag=true;moved=0;lastX=e.clientX;wrap.classList.add('dragging');wrap.setPointerCapture(e.pointerId)});
 wrap.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lastX;lastX=e.clientX;moved+=Math.abs(dx);rot+=dx*.3;vel=dx*.3;render()});
 const end=()=>{drag=false;wrap.classList.remove('dragging')};wrap.addEventListener('pointerup',end);wrap.addEventListener('pointercancel',end);
 wrap.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();rot-=e.deltaX*.1;render()}},{passive:false});
 wrap.addEventListener('click',e=>{if(moved>9){e.preventDefault();e.stopPropagation()}},true);
});
/* Horizontal PR showcase: drag + native swipe/scroll */
document.querySelectorAll('.pr-scroll').forEach(el=>{
 let drag=false,startX=0,startL=0,moved=0;
 el.addEventListener('pointerdown',e=>{drag=true;moved=0;startX=e.clientX;startL=el.scrollLeft;el.classList.add('dragging')});
 el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-startX;moved=Math.max(moved,Math.abs(dx));el.scrollLeft=startL-dx});
 const end=()=>{drag=false;el.classList.remove('dragging')};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('pointerleave',end);
 el.addEventListener('click',e=>{if(moved>9){e.preventDefault();e.stopPropagation()}},true);
});
/* Lightbox + hover-play */
const lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Image preview');lb.innerHTML='<img alt="">';document.body.appendChild(lb);
lb.addEventListener('click',()=>lb.classList.remove('open'));addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
document.addEventListener('click',e=>{const el=e.target.closest('[data-lightbox]');if(el){lb.querySelector('img').src=el.dataset.lightbox;lb.querySelector('img').alt=el.alt||'Image';lb.classList.add('open')}});
document.querySelectorAll('video[data-hover-play]').forEach(v=>{const play=()=>{if(!v.src){v.src=FAST_VIDEO;v.load()}v.play().catch(()=>{})};const host=v.closest('.media-panel,div');host?.addEventListener('pointerenter',()=>{if(fine)play()});host?.addEventListener('pointerleave',()=>{if(fine)v.pause()});v.addEventListener('click',()=>v.paused?play():v.pause())});
/* Smooth page transitions */
if(!reduced)document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;e.preventDefault();document.body.style.transition='opacity .26s ease';document.body.style.opacity='0';setTimeout(()=>location.href=a.href,270)});
})();

/* UI/UX polish: skip link, nav state, external-link safety, collage marquee */
(()=>{const main=document.querySelector('main');if(main&&!main.id)main.id='main';const skip=document.createElement('a');skip.className='skip-link';skip.href='#main';skip.textContent='Skip to content';document.body.prepend(skip);
const brand=document.querySelector('.brand');if(brand)brand.innerHTML='<img src="damon.jpg" alt="" width="34" height="34" decoding="async"><span>Aaqil Mohamed</span>';
const nav=document.querySelector('nav');const onNav=()=>nav&&nav.classList.toggle('scrolled',scrollY>24);addEventListener('scroll',onNav,{passive:true});onNav();
document.querySelectorAll('a[href^="http"]').forEach(a=>{if(!a.href.includes(location.hostname)){a.rel='noopener noreferrer'}});
const track=document.querySelector('.marquee-track');if(track){const w='MYSTIC FALLS ✦ DAMON ✦ CROWS ✦ THE RING ✦ BOURBON ✦ SALVATORE MANSION ✦ NEWSPAPER ✦ WHITE MOON ✦ 107 MERGED PRS ✦ ';track.innerHTML=`<span>${w.repeat(2)}</span><span>${w.repeat(2)}</span>`}
})();

/* Monochrome: white moon, silver 3D, no red anywhere */
(()=>{const s=document.createElement('style');s.textContent='#webgl,canvas{filter:grayscale(1) contrast(1.06)!important}img,video{filter:grayscale(1) contrast(1.05)}';document.head.appendChild(s);const m=document.querySelector('meta[name="theme-color"]');if(m)m.content='#050505';})();

/* Damon prominent at hero side, BW; kill remaining inline reds */
(()=>{const s=document.createElement('style');s.textContent='.fog,.stars,.crow{filter:grayscale(1)!important}.ember{background:#e8e8e8!important;box-shadow:0 0 14px #fff!important}.hero{position:relative}.damon-side{position:absolute;right:clamp(10px,4vw,64px);top:50%;transform:translateY(-50%) rotate(2deg);z-index:3;width:min(300px,26vw);margin:0;border:2px solid #f2f2f2;box-shadow:10px 10px 0 #8a8a8a,0 30px 70px rgba(0,0,0,.7);background:#000;overflow:hidden}.damon-side img{display:block;width:100%;height:min(430px,52vh);object-fit:cover;filter:grayscale(1) contrast(1.12)}.damon-side figcaption{padding:10px 12px;font-family:Georgia,serif;letter-spacing:.18em;text-transform:uppercase;font-size:11px;color:#f2f2f2;background:#050505;border-top:1px solid #888}@media(max-width:900px){.damon-side{width:150px;right:12px;top:auto;bottom:18px;transform:rotate(2deg)}.damon-side img{height:190px}}@media(max-width:520px){.damon-side{width:112px;opacity:.94}.damon-side img{height:140px}.damon-side figcaption{font-size:9px;padding:7px}}';document.head.appendChild(s);const hero=document.querySelector('.hero');if(hero&&!hero.querySelector('.damon-side')){const f=document.createElement('figure');f.className='damon-side';f.innerHTML='<img src="damon.jpg" alt="Damon Salvatore" decoding="async"><figcaption>Damon · Mystic Falls</figcaption>';hero.appendChild(f);}})();

(()=>{const s=document.createElement('style');s.textContent='.moon{display:none!important}@media(min-width:1100px){.damon-side{right:-345px!important;width:305px}}@media(min-width:901px) and (max-width:1099px){.damon-side{width:210px;right:-40px}}';document.head.appendChild(s);})();
