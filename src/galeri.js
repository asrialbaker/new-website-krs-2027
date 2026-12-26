/* ---------- Halaman Galeri: album daripada galeri.json, foto dalam galeri/aset ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
/* AL: [id, kategori, tajuk, tarikh/tempat, muka album, [[fail, nisbah, kapsyen]]] */
const AL=__AGENTS__,A=p=>`galeri/aset/${p}.webp`;
const KT=[['semua','Semua'],['haji','Di Tanah Suci'],['berlepas','Berlepas'],['kursus','Kursus'],['majlis','Majlis']];
$('#ck').innerHTML=KT.map(([k,n])=>`<button type="button" data-k="${k}" class="min-h-11.5 px-5 rounded-full border border-gold/60 bg-white text-[15px] font-medium transition hover:bg-sand aria-pressed:bg-maroon aria-pressed:border-maroon aria-pressed:text-white">${n}</button>`).join('');
$('#al').innerHTML=AL.map(([id,k,t,d,c,f],i)=>`<li data-k="${k}"><button type="button" data-a="${i}" aria-label="Buka album ${t}, ${f.length} foto" class="gph block w-full text-left rounded-[20px]"><span class="relative block overflow-hidden rounded-[20px] bg-sand"><img src="${A(id+'-muka')}" alt="${f[c][2]}" loading="lazy" class="block w-full aspect-[3/2] object-cover"><span class="absolute right-3 bottom-3 rounded-full bg-white px-3.5 py-1 text-[13.5px] font-semibold text-maroon">${f.length} foto</span></span><b class="block font-head font-bold text-[19px] leading-snug tracking-[-.01em] mt-3.5">${t}</b><span class="block text-[14.5px] text-soft mt-0.5">${d}</span></button></li>`).join('');
const tapis=k=>{let n=0;$$('#al>li').forEach(l=>{const y=k==='semua'||l.dataset.k===k;l.hidden=!y;n+=y});$$('#ck button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$('#kira').textContent=n+' album'};
$('#ck').onclick=e=>{const b=e.target.closest('button');if(b)tapis(b.dataset.k)};tapis('semua');

/* ---------- Lightbox: foto membesar dari tempat diklik ---------- */
const lb=$('#lb'),im=$('#lbI'),tenang=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,EO='cubic-bezier(.2,.8,.2,1)';let cur=null,dari=null,bt=null,tutupan=false;
const letak=()=>{const [,,t,,,f]=AL[cur.a],p=f[cur.i];im.style.width=`min(100cqw,calc(100cqh*${p[1]}))`;im.style.aspectRatio=p[1];im.src=A(p[0]);im.alt=p[2];$('#lbC').textContent=p[2];$('#lbT').textContent=t;$('#lbN').textContent=`${cur.i+1} daripada ${f.length}`;
 [1,-1].forEach(d=>{new Image().src=A(f[(cur.i+d+f.length)%f.length][0])});
 const L=$('#lbL');[...L.children].forEach((b,i)=>{b.style.borderColor=i===cur.i?'#ecd08c':'transparent';b.style.opacity=i===cur.i?1:.55;b.setAttribute('aria-current',i===cur.i)});const b=L.children[cur.i];if(b)L.scrollLeft=b.offsetLeft-L.offsetLeft-L.clientWidth/2+b.offsetWidth/2};
const anjak=()=>{const a=dari.getBoundingClientRect(),b=im.getBoundingClientRect();if(!a.width||!b.width)return null;const s=Math.max(a.width/b.width,a.height/b.height);
 return {transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${s})`,clipPath:`inset(${Math.max(0,(1-a.height/(b.height*s))*50)}% ${Math.max(0,(1-a.width/(b.width*s))*50)}% round 20px)`}};
const PENUH={transform:'none',clipPath:'inset(0% 0% round 14px)'};
const buka=(a,i,el)=>{if(lb.open)return;cur={a,i};bt=el;dari=$('img',el);const f=AL[a][5],s=f.length<2;$('#lbP').hidden=$('#lbA').hidden=s;
 $('#lbL').innerHTML=s?'':f.map((p,k)=>`<button type="button" data-i="${k}" aria-label="${p[2]}" class="flex-none w-[78px] h-14 rounded-[10px] overflow-hidden border-3"><img src="${A(p[0]+'-k')}" alt="" class="block size-full object-cover"></button>`).join('');
 lb.showModal();document.documentElement.style.overflow='hidden';letak();lb.focus();if(tenang())return;lb.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});const k=anjak();if(k)im.animate([k,PENUH],{duration:440,easing:EO})};
const pergi=(i,d)=>{if(tutupan)return;const n=AL[cur.a][5].length;if(n<2)return;cur.i=(i+n)%n;letak();if(!tenang())im.animate([{opacity:0,transform:`translateX(${d*60}px) scale(.98)`},{opacity:1,transform:'none'}],{duration:300,easing:EO})};
/* Penutup: 'close' sentiasa membersihkan keadaan, walaupun pelayar menutup dialog sendiri */
lb.addEventListener('close',()=>{tutupan=false;document.documentElement.style.overflow='';lb.getAnimations().concat(im.getAnimations()).forEach(x=>x.cancel());bt?.focus({preventScroll:true})});
const tutup=()=>{if(tutupan||!lb.open)return;if(tenang())return lb.close();tutupan=true;const k=anjak();if(k)im.animate([PENUH,k],{duration:300,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});lb.animate([{opacity:1},{opacity:1,offset:.55},{opacity:0}],{duration:300,fill:'forwards'});setTimeout(()=>lb.open&&tutupan&&lb.close(),300)};
$('#al').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){const a=+b.dataset.a;buka(a,AL[a][4],b)}});
$('#utamaA').onclick=e=>buka(AL.findIndex(a=>a[0]==='haji'),0,e.currentTarget);
$('#lbX').onclick=tutup;$('#lbP').onclick=()=>pergi(cur.i-1,-1);$('#lbA').onclick=()=>pergi(cur.i+1,1);
$('#lbL').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;if(i!==cur.i)pergi(i,i>cur.i?1:-1)}};
lb.addEventListener('cancel',e=>{e.preventDefault();tutup()});
lb.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();tutup()}else if(e.key==='ArrowRight')pergi(cur.i+1,1);else if(e.key==='ArrowLeft')pergi(cur.i-1,-1)});
let x0=0,leret=false;const pt=$('#lbS');pt.onpointerdown=e=>{x0=e.clientX;leret=false};pt.onpointerup=e=>{const d=e.clientX-x0;leret=Math.abs(d)>45;if(leret)pergi(cur.i+(d<0?1:-1),d<0?1:-1)};lb.onclick=e=>{if(!leret&&!e.target.closest('button,img,p'))tutup();leret=false};

/* ---------- Video: YouTube. Pratonton Claude menyekat pemain, jadi pautan dipaparkan di sana ---------- */
const VD=[['WfcG_6-aimQ','v1','Ada Apa Di Kota Madinah?','Fikri ZamRi, YouTube'],['0yxdr04YBqw','v2','Perjalanan Umrah Kota Mekah','Fikri ZamRi, YouTube'],['_yzYkLhat6Q','v3','Nen Tebabo, bahagian 1: Makkah','Ea Lahai Channel, YouTube'],['s9Ik5VGwUeY','v4','Nen Tebabo, bahagian 2: Madinah','Ea Lahai Channel, YouTube']],PV=/claude/.test(location.hostname);let vi=0;
const PB=`<span class="absolute inset-0 grid place-items-center"><span class="size-[72px] sm:size-[84px] rounded-full bg-maroon text-white grid place-items-center shadow-xl transition group-hover:scale-105">${ic('play','size-8')}</span></span>`;
const pautV=()=>{const [id,g,t]=VD[vi];$('#vp').innerHTML=`<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" aria-label="Tonton ${t} di YouTube" class="group absolute inset-0"><img src="${A(g)}" alt="" class="size-full object-cover">${PB}<span class="absolute left-4 bottom-4 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-maroon">Tonton di YouTube</span></a>`};
const mainV=()=>{const [id,,t]=VD[vi];$('#vp').innerHTML=`<iframe class="absolute inset-0 size-full border-0" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&hl=ms" title="${t}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`};
const video=(i,main)=>{vi=i;const [,g,t,c]=VD[i];$('#vt').textContent=t;$('#vc').textContent=c;$$('#vl button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(PV)return pautV();if(main)return mainV();$('#vp').innerHTML=`<button type="button" aria-label="Mainkan ${t}" class="group absolute inset-0 w-full"><img src="${A(g)}" alt="" class="size-full object-cover">${PB}</button>`;$('#vp button').onclick=mainV};
$('#vl').innerHTML=VD.map(([,g,t,c],i)=>`<li><button type="button" data-v="${i}" class="w-full flex items-center gap-3.5 p-2.5 rounded-[16px] border border-gold/35 text-left transition hover:bg-white aria-pressed:bg-white aria-pressed:border-maroon"><img src="${A(g+'-k')}" alt="" loading="lazy" class="w-[126px] aspect-video object-cover rounded-[10px] flex-none"><span><b class="block text-[15px] font-semibold leading-snug">${t}</b><span class="block text-[13.5px] text-soft mt-0.5">${c}</span></span></button></li>`).join('');
$('#vl').onclick=e=>{const b=e.target.closest('button');if(b){video(+b.dataset.v,true);if(innerWidth<1024)$('#vp').scrollIntoView({block:'center'})}};
document.addEventListener('securitypolicyviolation',e=>{if(/frame|child/.test(e.effectiveDirective))pautV()});
const tab=t=>{const v=t==='video';$('#pFoto').hidden=v;$('#pVideo').hidden=!v;$('#pVideo').style.display=v?'':'none';$$('#tab button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===t));video(vi)};
$('#tab').onclick=e=>{const b=e.target.closest('button');if(b){tab(b.dataset.tab);history.replaceState(null,'','#'+b.dataset.tab)}};
const ikutH=()=>tab(location.hash==='#video'?'video':'foto');ikutH();addEventListener('hashchange',ikutH);
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
