/* ---------- Halaman Testimoni: video YouTube daripada krstravel.com.my/testimoni-jemaah-krs ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
/* TV: [id YouTube, tajuk, keterangan, tahun, fail gambar]. Lima yang pertama dipaparkan besar di atas */
const TV=__AGENTS__,A=p=>`testimoni/aset/${p}.webp`,PV=/claude/.test(location.hostname);
const main=s=>`<span class="absolute left-3 bottom-3 ${s} rounded-full bg-white text-maroon grid place-items-center">${ic('play','size-[44%] fill-current')}</span>`;
const kad=(i,c,p,s)=>`<button type="button" data-v="${i}" aria-label="Tonton video ${TV[i][1]}, ${TV[i][2]}" class="gph block w-full ${c}"><span class="relative block aspect-[9/16] rounded-[20px] overflow-hidden bg-[#5c0309]"><img src="${A(TV[i][4])}" alt="" ${p} class="block size-full object-cover">${main(s)}</span><b class="block font-head font-bold leading-snug mt-3 text-[15.5px]">${TV[i][1]}</b><span class="block text-[13.5px] opacity-80 mt-0.5">${TV[i][2]}</span></button>`;
$('#tp').innerHTML=['lg:w-[178px]','lg:w-[208px]','lg:w-[244px]','lg:w-[208px]','lg:w-[178px]'].map((w,i)=>`<li class="w-[218px] ${w}">${kad(i,'lg:text-center text-left','','size-11.5')}</li>`).join('');
$('#al').innerHTML=TV.map((v,i)=>`<li data-y="${v[3]}">${kad(i,'text-left','loading="lazy"','size-10')}</li>`).join('');
let urut=TV.map((_,i)=>i);
const tapis=y=>{urut=TV.map((_,i)=>i).filter(i=>!y||TV[i][3]===y);$$('#al>li').forEach((l,i)=>l.hidden=!urut.includes(i));$$('#ck button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y===y));$('#kira').textContent=urut.length+' video'};
$('#ck').innerHTML=[['','Semua'],['2026','2026'],['2025','2025'],['lama','2024 dan sebelum']].map(([y,n])=>`<button type="button" data-y="${y}" class="min-h-11.5 px-5 rounded-full border border-gold/60 bg-white text-[15px] font-medium transition hover:bg-sand aria-pressed:bg-maroon aria-pressed:border-maroon aria-pressed:text-white">${n}</button>`).join('');
$('#ck').onclick=e=>{const b=e.target.closest('button');if(b)tapis(b.dataset.y)};tapis('');

/* ---------- Pemain: gambar membesar dari tempat diklik, kemudian video dimainkan ---------- */
const lb=$('#lb'),im=$('#lbI'),tenang=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,EO='cubic-bezier(.2,.8,.2,1)';let S=[],n=0,dari=null,bt=null,tutupan=false,jam=0,sekat=PV;
const poster=()=>{const v=TV[S[n]];im.innerHTML=`<img src="${A(v[4])}" alt="" draggable="false" class="absolute inset-0 size-full object-cover select-none">`+(sekat?`<a href="https://www.youtube.com/shorts/${v[0]}" target="_blank" rel="noopener" class="absolute inset-0 grid place-items-center"><span class="size-20 rounded-full bg-maroon text-white grid place-items-center shadow-xl">${ic('play','size-8 fill-current')}</span><span class="absolute bottom-4 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-maroon">Tonton di YouTube</span></a>`:'')};
const mainkan=()=>{if(sekat||!lb.open||tutupan)return;const v=TV[S[n]],f=document.createElement('iframe');f.className='absolute inset-0 size-full border-0';f.title=`${v[1]}, ${v[2]}`;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.src=`https://www.youtube-nocookie.com/embed/${v[0]}?autoplay=1&rel=0&playsinline=1&hl=ms`;im.append(f)};
const letak=()=>{const v=TV[S[n]];clearTimeout(jam);poster();$('#lbC').textContent=v[1];$('#lbT').textContent=v[2];$('#lbN').textContent=`${n+1} daripada ${S.length}`;
 const L=$('#lbL');[...L.children].forEach((b,i)=>{b.style.borderColor=i===n?'#ecd08c':'transparent';b.style.opacity=i===n?1:.55;b.setAttribute('aria-current',i===n)});const b=L.children[n];if(b)L.scrollLeft=b.offsetLeft-L.offsetLeft-L.clientWidth/2+b.offsetWidth/2;
 jam=setTimeout(mainkan,tenang()?0:480)};
const PENUH={transform:'none',clipPath:'inset(0% 0% round 16px)'};
const anjak=()=>{const a=dari.getBoundingClientRect(),b=im.getBoundingClientRect();if(!a.width||!b.width)return null;const s=a.width/b.width;return {transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${s})`,clipPath:`inset(0% 0% round ${20/s}px)`}};
const buka=(s,i,el)=>{if(lb.open)return;S=s;n=i;bt=el;dari=$('span',el);$('#lbL').innerHTML=S.map((k,j)=>`<button type="button" data-i="${j}" aria-label="${TV[k][1]}, ${TV[k][2]}" class="flex-none w-10.5 h-17 rounded-[10px] overflow-hidden border-3"><img src="${A(TV[k][4]+'-k')}" alt="" class="block size-full object-cover"></button>`).join('');
 lb.showModal();document.documentElement.style.overflow='hidden';letak();lb.focus();if(tenang())return;lb.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});const k=anjak();if(k)im.animate([k,PENUH],{duration:440,easing:EO})};
const pergi=(i,d)=>{if(tutupan||S.length<2)return;n=(i+S.length)%S.length;letak();if(!tenang())im.animate([{opacity:0,transform:`translateX(${d*60}px) scale(.98)`},{opacity:1,transform:'none'}],{duration:300,easing:EO})};
lb.addEventListener('close',()=>{clearTimeout(jam);tutupan=false;im.innerHTML='';document.documentElement.style.overflow='';lb.getAnimations().concat(im.getAnimations()).forEach(x=>x.cancel());bt?.focus({preventScroll:true})});
const tutup=()=>{if(tutupan||!lb.open)return;clearTimeout(jam);if(tenang())return lb.close();poster();tutupan=true;const k=n===S.indexOf(+bt.dataset.v)&&anjak();im.animate(k?[PENUH,k]:[{transform:'none',opacity:1},{transform:'scale(.92)',opacity:0}],{duration:300,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});lb.animate([{opacity:1},{opacity:1,offset:.55},{opacity:0}],{duration:300,fill:'forwards'});setTimeout(()=>lb.open&&tutupan&&lb.close(),300)};
$('#tp').onclick=e=>{const b=e.target.closest('[data-v]');if(b)buka(TV.map((_,i)=>i),+b.dataset.v,b)};
$('#al').onclick=e=>{const b=e.target.closest('[data-v]');if(b)buka(urut,urut.indexOf(+b.dataset.v),b)};
$('#lbX').onclick=tutup;$('#lbP').onclick=()=>pergi(n-1,-1);$('#lbA').onclick=()=>pergi(n+1,1);
$('#lbL').onclick=e=>{const b=e.target.closest('button');if(b&&+b.dataset.i!==n)pergi(+b.dataset.i,+b.dataset.i>n?1:-1)};
lb.addEventListener('cancel',e=>{e.preventDefault();tutup()});
lb.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();tutup()}else if(e.key==='ArrowRight')pergi(n+1,1);else if(e.key==='ArrowLeft')pergi(n-1,-1)});
let x0=0,leret=false;const pt=$('#lbS');pt.onpointerdown=e=>{x0=e.clientX;leret=false};pt.onpointerup=e=>{const d=e.clientX-x0;leret=Math.abs(d)>45;if(leret)pergi(n+(d<0?1:-1),d<0?1:-1)};
lb.onclick=e=>{if(leret){e.preventDefault();leret=false;return}if(!e.target.closest('button,a,p,#lbI'))tutup()};
document.addEventListener('securitypolicyviolation',e=>{if(/frame|child/.test(e.effectiveDirective)&&!sekat){sekat=true;if(lb.open)poster()}});
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
