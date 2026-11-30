const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const media=(src,cls)=>src?`<img class="${cls}" src="${src}" alt="" loading="lazy">`:`<div class="${cls} bg-gradient-to-br from-primary-fixed via-secondary-fixed to-tertiary-fixed"></div>`;
const IMG='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300';
const CARD='bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group';
const foot=(l,r,c)=>`<div class="flex items-center justify-between pt-space-md mt-space-md border-t border-surface-container text-body-sm text-on-surface-variant"><span>${l}</span><span class="text-${c} font-label-md text-label-md">${r}</span></div>`;

const R={
buzz:b=>`<article class="${CARD}"><div class="relative h-44 overflow-hidden bg-surface-container">${media(b.img,IMG)}<span class="absolute top-3 left-3 bg-${b.c} text-on-primary font-label-caps text-label-caps px-space-xs py-0.5 rounded-full">${b.tag}</span>${b.play?'<div class="absolute inset-0 flex items-center justify-center"><div class="w-12 h-12 rounded-full bg-surface/90 flex items-center justify-center shadow-lg"><span class="material-symbols-outlined">play_arrow</span></div></div>':''}</div><div class="p-space-md flex-1 flex flex-col justify-between"><div><span class="font-label-caps text-label-caps text-outline">${b.meta}</span><h3 class="font-headline-sm text-[18px] leading-tight font-bold mt-1 group-hover:text-${b.c} transition-colors">${b.title}</h3></div>${foot(b.by,b.cta,b.c)}</div></article>`,
pillars:p=>`<a href="${p.href}" class="group bg-surface-container-lowest p-space-lg rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"><div><div class="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-${p.c} mb-space-md"><span class="material-symbols-outlined text-[32px]">${p.i}</span></div><div class="flex items-center gap-space-xs mb-space-xs"><span class="font-label-caps text-label-caps text-${p.c} font-bold">PILAR ${p.n}</span><span class="font-label-caps text-label-caps text-outline">• ${p.k}</span></div><h3 class="font-headline-md text-headline-md uppercase font-bold mb-space-xs">${p.t}</h3><p class="font-body-md text-body-md text-on-surface-variant mb-space-md">${p.d}</p></div><div class="flex items-center justify-between"><span class="font-label-md text-label-md text-${p.c} font-bold">${p.cta}</span><span class="material-symbols-outlined text-${p.c} group-hover:translate-x-2 transition-transform">arrow_forward</span></div></a>`,
learn:l=>`<article data-cat="${l.cat}" class="${CARD}"><div class="relative h-44 bg-surface-container overflow-hidden">${media(l.img,IMG)}<span class="absolute top-3 left-3 px-space-xs py-0.5 rounded bg-${l.c} text-on-primary font-label-caps text-label-caps">${l.badge}</span></div><div class="p-space-md flex-1 flex flex-col justify-between"><div><span class="font-label-caps text-label-caps text-outline">${l.meta}</span><h3 class="font-headline-sm text-[17px] leading-snug font-bold mt-1 group-hover:text-${l.c} transition-colors">${l.title}</h3><p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">${l.d}</p></div>${foot(l.by,'<span class="material-symbols-outlined text-[18px]">bookmark</span>','outline')}</div></article>`,
watch:w=>`<div class="${CARD} hover:shadow-md"><div class="relative h-40 bg-surface-container overflow-hidden">${media(w.img,IMG)}<span class="absolute bottom-2 right-2 bg-on-surface/80 text-surface font-label-caps text-label-caps px-2 py-0.5 rounded">${w.dur}</span></div><div class="p-space-md"><span class="font-label-caps text-label-caps text-secondary font-bold">${w.meta}</span><h4 class="font-headline-sm text-[16px] font-bold mt-1 group-hover:text-secondary transition-colors">${w.title}</h4><p class="font-body-sm text-body-sm text-on-surface-variant mt-1">${w.d}</p></div></div>`,
events:e=>`<div class="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"><div><div class="relative h-48 rounded-xl overflow-hidden mb-space-md">${media(e.img,IMG)}<div class="absolute top-3 left-3 bg-surface-container-lowest/90 px-space-sm py-1 rounded-lg text-center font-bold"><span class="block text-[16px] text-${e.c} leading-none">${e.day}</span><span class="block text-[10px] uppercase">${e.mon}</span></div><span class="absolute bottom-3 right-3 bg-on-surface/80 text-surface font-label-caps text-label-caps px-space-xs py-0.5 rounded">${e.loc}</span></div><span class="font-label-caps text-label-caps text-${e.c} font-bold">${e.kind}</span><h3 class="font-headline-sm text-headline-sm font-bold mt-1">${e.title}</h3><p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">${e.d}</p></div><div class="flex items-center justify-between pt-space-md mt-space-md border-t border-surface-container"><span class="font-label-caps text-label-caps text-outline">${e.note}</span><button class="bg-${e.c} text-on-primary font-label-md text-label-md px-space-md py-space-xs rounded-full">${e.btn}</button></div></div>`,
jobs:j=>`<div class="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-space-md group"><div class="flex items-center gap-space-md"><div class="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-${j.c} font-bold text-lg">${j.ab}</div><div><div class="flex items-center gap-space-xs"><h4 class="font-headline-sm text-[18px] font-bold">${j.title}</h4><span class="px-space-xs py-0.5 rounded bg-surface-container font-label-caps text-label-caps">${j.mode}</span></div><p class="font-body-sm text-body-sm text-on-surface-variant">${j.info}</p></div></div><div class="flex items-center gap-space-md"><div class="text-right"><span class="block font-headline-sm text-[16px] font-bold text-${j.c}">${j.pay}</span><span class="font-label-caps text-label-caps text-outline">${j.dl}</span></div><button class="bg-on-surface text-surface font-label-md text-label-md px-space-md py-space-sm rounded-full hover:bg-${j.c} transition-colors">Lamar Sekarang</button></div></div>`,
articles:a=>`<article class="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"><div><div class="h-48 rounded-xl overflow-hidden mb-space-md">${media(a.img,IMG)}</div><span class="font-label-caps text-label-caps text-${a.c} font-bold">${a.meta}</span><h4 class="font-headline-sm text-[18px] font-bold mt-1 leading-snug">${a.title}</h4><p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">${a.d}</p></div><div class="flex items-center justify-between pt-space-md mt-space-md border-t border-surface-container text-body-sm text-outline"><span>${a.by}</span><span class="text-${a.c} font-label-md text-label-md">Baca →</span></div></article>`
};
const fill=(id,fn,data)=>{const el=document.getElementById(id);if(el)el.innerHTML=data.map(fn).join('')};
fill('buzz-scroller',R.buzz,BUZZ);fill('pillars-grid',R.pillars,PILLARS);fill('learn-grid',R.learn,LEARN);
fill('watch-grid',R.watch,WATCH);fill('events-grid',R.events,EVENTS);fill('jobs-list',R.jobs,JOBS);fill('articles-grid',R.articles,ARTICLES);

// Navigasi
const navCls='font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-full px-space-sm py-space-xs transition-colors';
const ACT='text-on-surface font-bold bg-surface-container-high rounded-full px-space-md py-space-xs';
$('#main-nav').innerHTML=NAV.map(([id,t],i)=>`<a href="#${id==='home'?'':id}" data-nav="${id}" class="${i?navCls:ACT}">${t}</a>`).join('');
const setActive=id=>$$('#main-nav a').forEach(a=>{const on=a.dataset.nav===id;a.className=on?ACT:navCls});
$$('#main-nav a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const id=a.dataset.nav;id==='home'?scrollTo({top:0,behavior:'smooth'}):document.getElementById(id)?.scrollIntoView();setActive(id)}));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-40% 0px -55% 0px'});
NAV.slice(1).forEach(([id])=>{const s=document.getElementById(id);s&&io.observe(s)});

// Carousel buzz
$('#buzz-prev')?.addEventListener('click',()=>$('#buzz-scroller').scrollBy({left:-320,behavior:'smooth'}));
$('#buzz-next')?.addEventListener('click',()=>$('#buzz-scroller').scrollBy({left:320,behavior:'smooth'}));

// Tab Learn (filter)
const TON='bg-on-surface text-surface',TOFF='text-on-surface-variant hover:text-on-surface';
$$('.learn-tab-btn').forEach(t=>t.addEventListener('click',()=>{
  $$('.learn-tab-btn').forEach(x=>{x.classList.remove(...TON.split(' '));x.classList.add(...TOFF.split(' '))});
  t.classList.add(...TON.split(' '));t.classList.remove(...TOFF.split(' '));
  $$('#learn-grid article').forEach(a=>a.style.display=(t.dataset.cat==='all'||a.dataset.cat===t.dataset.cat)?'flex':'none');
}));

// Pencarian artikel
$('#article-search-input')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();
  $$('#articles-grid article').forEach(a=>a.style.display=a.innerText.toLowerCase().includes(q)?'flex':'none')});

// Form kontak
$('#contact-form')?.addEventListener('submit',e=>{e.preventDefault();alert('Mantap! Pesan lu udah masuk ke tim KAMPUS+. Ditunggu ya balesannya!');e.target.reset()});

// Progress bar baca
addEventListener('scroll',()=>{const d=document.documentElement,h=d.scrollHeight-d.clientHeight;$('#reading-progress').style.transform=`scaleX(${h>0?d.scrollTop/h:0})`},{passive:true});
