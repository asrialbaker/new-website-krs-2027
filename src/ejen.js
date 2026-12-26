/* ---------- Halaman Ejen: data daripada agents.json ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
const AG=__AGENTS__,NG=['Johor','Kedah','Kelantan','Kuala Lumpur','Melaka','Negeri Sembilan','Pahang','Perak','Perlis','Pulau Pinang','Sabah','Sarawak','Selangor','Terengganu'],bil=n=>AG.filter(a=>a.s===n).length;
$('#nA').textContent=AG.length;$('#nN').textContent=new Set(AG.map(a=>a.s)).size;
$('#ng').innerHTML=[['','Semua',AG.length],...NG.map(n=>[n,n,bil(n)])].map(([v,n,b])=>`<button data-n="${v}" class="min-h-11 px-3.5 rounded-[12px] flex items-center justify-between gap-2.5 text-[14.5px] font-medium text-left transition max-lg:border max-lg:border-gold/35 hover:bg-sand aria-pressed:bg-maroon aria-pressed:text-white ${b?'':'text-soft'}">${n}<span class="text-[13px] opacity-75">${b}</span></button>`).join('');
$('#ag').innerHTML=AG.map(a=>`<li data-s="${a.s}" class="card !bg-white !rounded-[18px] overflow-hidden flex flex-col"><img data-i="${a.i}" alt="${a.n}" loading="lazy" class="w-full aspect-[4/5] object-cover object-top bg-sand"><div class="p-3 sm:p-3.5 flex flex-col flex-1"><h3 class="text-[15px] sm:text-[15.5px] leading-snug">${a.n}</h3><p class="flex items-center gap-1 text-[13.5px] text-soft mt-1 mb-3">${ic('map-pin','size-3.5 flex-none text-bronze')}${a.s}</p><a class="mt-auto min-h-11 rounded-full bg-[#25d366] hover:bg-[#1fbf5b] text-[#0b2b17] font-semibold text-[13.5px] whitespace-nowrap flex items-center justify-center gap-1.5 transition" href="${wa('Salam, saya ingin bertanya tentang pakej KRS Travel.',a.w)}" target="_blank" rel="noopener" aria-label="WhatsApp ${a.n}">${ic('wa','size-4 flex-none')}${a.t}</a><a class="min-h-11 flex items-center justify-center text-[13.5px] font-semibold text-maroon hover:underline underline-offset-4 -mb-1.5" href="https://krstravel.com.my/ejen/${a.f}" target="_blank" rel="noopener" aria-label="Lihat profil ${a.n}">Lihat profil</a></div></li>`).join('');
const pilih=n=>{let k=0;$$('#ag>li').forEach(l=>{const y=!n||l.dataset.s===n;l.hidden=!y;l.style.display=y?'':'none';k+=y});$$('#ng button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n));$('#kira').textContent=k?`Memaparkan ${k} ejen${n?' di '+n:''}`:'';$('#tiada').hidden=!!k};
$('#ng').onclick=e=>{const b=e.target.closest('button');if(b){pilih(b.dataset.n);if(innerWidth<1024)$('#kira').scrollIntoView({block:'start'});else if($('#senarai').getBoundingClientRect().top<0)$('#senarai').scrollIntoView()}};
pilih('');
const dg=$('#zoom');$('#pB').onclick=()=>{dg.showModal();dg.scrollTop=0};$('#zX').onclick=()=>dg.close();dg.onclick=e=>{if(e.target===dg)dg.close()};
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
