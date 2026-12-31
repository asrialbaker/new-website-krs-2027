/* ---------- Halaman Umrah: tarikh daripada J (template.html), pilihan hotel dan harga bilik di sini ---------- */
let kind='semua',mon='',all=false,q='',dur='',sort='d';const open=new Set(),pick={},prog=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
/* pilihan: n nama, m [Makkah, meter], d [Madinah, meter], f fullboard, p [bilik, harga] */
const NK=['Nusk Al Eiman atau Concorde Dar Al Khair',80],TI=(a,b,c)=>[['Ber-4',a],['Ber-3',b],['Ber-2',c]];
const MK={ma:['Snood Ajyad atau Anwar Al Deafah',350],ka:['Azka Al Safa atau Al Olayan Ajyad',150],mq:['Makkah Tower',50]};
const TG=(a,b,c)=>[['Mandhi',MK.ma,a],['Kabsah',MK.ka,b],['Maqlubah',MK.mq,c]].map(([n,m,p])=>({n,m,d:NK,f:1,p:TI(...p)}));
const T={
 musim:[{n:'Bersama',m:['Dallah Ajyad atau Wahat Al Deafah',650],d:['Rua Al Deafah',350],f:0,p:[['Ber-4/5',6850],['Ber-3',7350],['Ber-2',8350]]},...TG([7950,8650,9450],[8650,9450,10650],[9750,10550,11750])],
 'Syawal Fullboard':TG([8098,8598,9398],[8698,9198,9898],[9598,9998,11198])};
const NT={musim:c=>`Bersama tidak termasuk makan (tambah RM800). Mandhi, Kabsah dan Maqlubah ialah pakej New Season fullboard. Semua pilihan percuma ziarah dan bermalam di Taif.${c?` Caj musim puncak ${rm(c)} seorang belum termasuk dalam harga.`:''}`,'Syawal Fullboard':()=>'Percuma bermalam dan ziarah Taif.'};
const MD={'Wahat Daefah':400,'Makkah Tower':80,'Snood Ajyad':80,'Dallah Ajyad':400};
const now=new Date(),day=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
const R=J.map((j,i)=>{const t=T[j.t]||T[j.k];return{...j,i,g:parseInt(j.h),n:t?(NT[j.t]||NT[j.k])(j.c):j.n,o:t||[{m:[j.x[0],j.x[2]],d:[j.x[1],MD[j.x[0]]],f:!j.nm,p:j.p.map(([l,p])=>[l.replace(/^Bilik (ber-)?(\S+).*/,(_,b,n)=>'Ber-'+n),p])}]}}).filter(r=>r.d>day);
const low=r=>Math.min(...r.o.flatMap(o=>o.p.map(p=>p[1]))),of=k=>R.filter(r=>k==='semua'||r.k===k);
R.forEach(r=>r.s=[r.t,r.h,r.a||AMAL,ml(r.d),...r.o.flatMap(o=>[o.n||'',o.m[0],o.d[0],o.f?'fullboard':'tanpa makan'])].join(' ').toLowerCase());

/* ---------- Ringkasan ---------- */
const DR=[...new Set(R.map(r=>r.g))].sort((a,b)=>a-b),dr=L=>{const a=[...new Set(L.map(r=>r.g))].sort((x,y)=>x-y);return(a.length>1?a.slice(0,-1).join(', ')+' dan ':'')+a.at(-1)+' hari'};
$('#uRange').textContent=R.length?`Jadual dibuka ${ml(R[0].d)} hingga ${ml(R.at(-1).d)}`:'Hubungi kami untuk jadual terkini';
$('#uStat').innerHTML=[['Pilihan berlepas',R.length],['Harga dari',R.length?rm(Math.min(...R.map(low))):'-'],['Hotel terdekat','±50 m'],['Tempoh',DR.length?`${DR[0]} – ${DR.at(-1)} hari`:'-']].map(([t,d])=>`<div class="card !bg-white/90 px-4 sm:px-5 py-4"><dt class="text-[13px] font-medium text-bronze">${t}</dt><dd class="font-head font-extrabold text-[21px] sm:text-[24px] tracking-[-.02em] text-maroon mt-0.5">${d}</dd></div>`).join('');
const PG=[['jejak','p1','Jejak Kasih Haji'],['ramadhan','p2','Ramadhan 1448H'],['syawal','p3','Syawal 1448H'],['musim','p4','Musim 1449H']].filter(([k])=>of(k).length);
$('#uProg').innerHTML=PG.map(([k,i,n])=>`<li><a href="#jadual" data-kind="${k}" class="card !bg-white/90 flex items-center gap-3.5 p-2.5 h-full transition hover:-translate-y-0.5 hover:!bg-white"><img data-i="${i}" alt="" class="size-[76px] rounded-[12px] object-cover flex-none"><span class="leading-snug"><b class="block font-head font-bold text-[16px]">${n}</b><span class="block text-[13px] text-soft">${of(k).length} pilihan, ${dr(of(k))}</span><span class="block text-[13px] text-soft">dari <b class="font-head font-bold text-[15.5px] text-maroon">${rm(Math.min(...of(k).map(low)))}</b></span></span></a></li>`).join('');

/* ---------- Jadual ---------- */
$('#uDur').innerHTML='<option value="">Semua tempoh</option>'+DR.map(g=>`<option value="${g}">${g} hari</option>`).join('');
const KD=KINDS.filter(([k])=>of(k).length);
$('#jKinds').innerHTML=KD.map(([k,l])=>`<button class="jtab" data-k="${k}">${l}<small>${of(k).length}</small></button>`).join('');
const tick=(r,o)=>`<span class="tag ${o.f?'tag-ok':''}">${o.f?'Fullboard':'Tanpa makan'}</span>${r.c?`<span class="tag tag-hot">Caj puncak +${rm(r.c)}</span>`:''}`;
const htl=o=>[['Makkah',o.m,'Masjidil Haram'],['Madinah',o.d,'Masjid Nabawi']].map(([k,[n,m],x])=>`<dt>${k}</dt><dd>${n}<span class="block text-[13px] font-normal text-soft">±${m} m ke ${x}</span></dd>`).join('');
const cost=o=>`<span class="text-[12.5px] text-soft">dari</span> <b class="font-head font-extrabold text-[22px] text-maroon tracking-[-.02em]">${rm(o.p[0][1])}</b><span class="block text-[12.5px] text-soft">seorang, bilik ${o.p[0][0].toLowerCase()}</span>`;
const ask=(r,o)=>{const D=new Date(r.d+'T00:00');return wa(`Salam KRS Travel, saya berminat dengan ${r.t}${o.n?', pakej '+o.n:''} (${r.h}), berlepas ${D.getDate()} ${ml(r.d)}.`)};
const tbl=r=>r.o.length>1?`<div class="overflow-x-auto"><table class="w-full text-left text-[13.5px] sm:text-[14px] [&_th]:font-medium [&_th]:text-soft [&_th]:text-[13px] [&_td]:py-2.5 [&_td]:pr-1.5 sm:[&_td]:pr-3 [&_td:last-child]:!pr-0 [&_th]:pb-1.5 [&_th]:pr-1.5 sm:[&_th]:pr-3 [&_tbody_tr]:border-t [&_tbody_tr]:border-gold/30"><caption class="sr-only">Perbandingan harga bilik</caption><thead><tr><th scope="col">Pakej</th>${['Ber-4','Ber-3','Ber-2'].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${r.o.map(o=>`<tr><th scope="row" class="!text-ink !text-[14px] !font-semibold !pt-2.5 align-top">${o.n}<span class="block text-[12.5px] font-normal text-soft">±${o.m[1]} m</span></th>${o.p.map(([,p])=>`<td class="font-head font-bold text-maroon whitespace-nowrap align-top">${rm(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<ul class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">${r.o[0].p.map(([l,p])=>`<li class="bg-white rounded-xl px-3.5 py-2.5"><span class="block text-[13px] text-soft">Bilik ${l.toLowerCase()}</span><b class="font-head text-[17px] text-maroon">${rm(p)}</b></li>`).join('')}</ul>`;
const btn=(r,o)=>o?'Tutup harga':r.o.length>1?'Bandingkan pilihan':'Lihat harga bilik';
const jad=()=>{const has=(r,m=mon)=>(kind==='semua'||r.k===kind)&&(!m||r.d.startsWith(m))&&(!dur||r.g===+dur)&&q.split(/\s+/).every(w=>r.s.includes(w));
 const L=R.filter(r=>has(r)),by={d:(a,b)=>a.d<b.d?-1:a.d>b.d?1:a.g-b.g,lo:(a,b)=>low(a)-low(b),hi:(a,b)=>low(b)-low(a),h:(a,b)=>a.g-b.g}[sort];L.sort(by);const V=all?L:L.slice(0,8);
 $$('#jKinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kind));
 const av=[...new Set(R.filter(r=>r.d.startsWith(mon)&&mon||has(r,'')).map(r=>r.d.slice(0,7)))].sort();
 $('#jMonths').innerHTML=[['','Semua bulan'],...av.map(m=>[m,ms(m)])].map(([m,l])=>`<button class="jm" data-m="${m}" aria-pressed="${m===mon}">${l}</button>`).join('');
 $('#jList').innerHTML=V.map(r=>{const D=new Date(r.d+'T00:00'),o=r.o[pick[r.i]??Math.max(0,q?r.o.findIndex(y=>[y.n,y.m[0],y.d[0],y.f?'fullboard':'tanpa makan'].join(' ').toLowerCase().includes(q)):0)],x=open.has(r.i);
  return `<li data-r="${r.i}" class="border-b border-gold/20 last:border-0 px-4 sm:px-5 py-5 transition hover:bg-white/85"><div class="grid grid-cols-[64px_1fr] lg:grid-cols-[64px_250px_1fr_150px_180px] gap-x-5 gap-y-4 items-center">
  <div class="rounded-xl overflow-hidden border border-gold/30 bg-white text-center shadow-md max-lg:self-start"><span class="block bg-maroon text-white text-[11px] font-semibold py-1.5 leading-none">${MS[D.getMonth()]} ${D.getFullYear()}</span><b class="block font-head font-extrabold text-[23px] leading-none pt-2">${String(D.getDate()).padStart(2,'0')}</b><span class="block text-[11.5px] text-soft pb-1.5">${DY[D.getDay()]}</span></div>
  <div><h3 class="text-[17px] leading-snug tracking-[-.01em]">${r.t}</h3><p class="text-[13.5px] text-soft">${r.h}, pulang ${r.e}</p><p class="text-[13.5px] text-soft leading-snug">${r.a||AMAL}</p><p data-tag class="flex flex-wrap gap-1.5 mt-1.5">${tick(r,o)}</p></div>
  <div class="max-lg:col-span-2 min-w-0">${r.o.length>1?`<div role="group" aria-label="Pilihan pakej" class="flex flex-wrap gap-1.5 mb-3">${r.o.map((y,n)=>`<button data-o="${n}" aria-pressed="${y===o}" class="min-h-10 px-3 rounded-[10px] border border-gold/45 bg-white text-[13.5px] font-medium transition hover:border-maroon aria-pressed:bg-maroon aria-pressed:border-maroon aria-pressed:text-white">${y.n}</button>`).join('')}</div>`:''}<dl data-h class="text-[14px] leading-snug grid grid-cols-[72px_1fr] gap-y-2 [&>dt]:text-[13px] [&>dt]:text-bronze [&>dt]:font-semibold [&>dd]:font-medium">${htl(o)}</dl></div>
  <p data-p class="max-lg:col-span-2 lg:text-right leading-tight" aria-live="polite">${cost(o)}</p>
  <div class="max-lg:col-span-2"><a data-a class="btn btn-sm btn-p w-full" href="${ask(r,o)}" target="_blank" rel="noopener">Saya berminat</a><button class="mx-auto flex items-center min-h-11 text-[13.8px] font-medium text-maroon underline underline-offset-4" data-row aria-expanded="${x}" aria-controls="r${r.i}">${btn(r,x)}</button></div></div>
  <div id="r${r.i}" ${x?'':'hidden'} class="mt-2 rounded-2xl bg-sand/60 border border-gold/25 p-3 sm:p-4">${tbl(r)}${r.n?`<p class="text-[13.5px] text-soft mt-3">${r.n}</p>`:''}</div></li>`}).join('')||`<li class="px-5 py-14 text-center"><h3 class="text-[19px]">Tiada tarikh yang sepadan</h3><p class="text-[14.5px] text-soft mt-1.5">Cuba kurangkan tapisan, atau tanya kami di WhatsApp.</p><button data-reset class="btn btn-sm btn-g mt-5">Kosongkan tapisan</button></li>`;
 $('#jShown').textContent=L.length?`Memaparkan ${V.length} daripada ${L.length} pilihan`:'';const m=$('#jMore');m.hidden=L.length<=8;m.textContent=all?'Paparkan sedikit':`Tunjukkan semua ${L.length} pilihan`};
$('#jKinds').onclick=e=>{const b=e.target.closest('button');if(b){kind=b.dataset.k;mon='';all=false;jad()}};
$('#jMonths').onclick=e=>{const b=e.target.closest('button');if(b){const m=b.dataset.m,x=$('#jMonths').scrollLeft;mon=m;all=false;jad();$('#jMonths').scrollLeft=x;$(`#jMonths [data-m="${m}"]`)?.focus({preventScroll:true})}};
$('#jMore').onclick=()=>{all=!all;jad();if(!all)$('#jadual').scrollIntoView({behavior:how})};
$('#uQ').oninput=e=>{q=e.target.value.trim().toLowerCase();all=false;jad()};
$('#uDur').onchange=e=>{dur=e.target.value;all=false;jad()};$('#uSort').onchange=e=>{sort=e.target.value;jad()};
$('#jList').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if('reset' in b.dataset){kind='semua';mon=q=dur='';$('#uQ').value=$('#uDur').value='';all=false;jad();$('#uQ').focus();return}
 const l=b.closest('li[data-r]'),i=+l.dataset.r,r=R.find(r=>r.i===i);
 if('row' in b.dataset){const o=!open.has(i);o?open.add(i):open.delete(i);b.setAttribute('aria-expanded',o);b.textContent=btn(r,o);$('#r'+i).hidden=!o;return}
 pick[i]=+b.dataset.o;const o=r.o[pick[i]];$$('[data-o]',l).forEach(x=>x.setAttribute('aria-pressed',x===b));$('[data-tag]',l).innerHTML=tick(r,o);$('[data-h]',l).innerHTML=htl(o);$('[data-p]',l).innerHTML=cost(o);$('[data-a]',l).href=ask(r,o)};

/* ---------- Januari 2027 (disembunyikan selepas bulan itu) ---------- */
$('#uJan').hidden=day>'2027-01-31';if(day>'2027-01-31')$('#uJan').style.display='none';
$('#uJanP').innerHTML=[['Mandhi',350,[8250,8650,9450]],['Kabsah',150,[8999,9799,10999]],['Maqlubah',50,[10550,11250,12550]]].map(([n,m,p])=>`<li class="rounded-[16px] bg-white/8 border border-goldlt/20 p-4"><p class="text-[14px]"><b class="font-semibold">${n}</b> <span class="text-[#d9c9ae]">±${m} m</span></p><p class="font-head font-extrabold text-[22px] text-goldlt mt-1">${rm(p[0])}</p><p class="text-[13px] text-[#d9c9ae] mt-0.5">Ber-3 ${rm(p[1])}, ber-2 ${rm(p[2])}</p></li>`).join('');

$('#uHotel').innerHTML=[['h3','Mandhi',MK.ma,'Masjidil Haram'],['h2','Kabsah',MK.ka,'Masjidil Haram'],['h1','Maqlubah',MK.mq,'Masjidil Haram'],['h4','Madinah, ketiga-tiga pakej',NK,'Masjid Nabawi']].map(([i,n,[h,m],x])=>`<li class="card !bg-white overflow-hidden"><img data-i="${i}" alt="${h.split(' atau ')[0]}" class="w-full aspect-[16/11] object-cover"><div class="p-5"><h3 class="text-[18px] leading-snug">${n}</h3><p class="text-[14px] text-soft mt-1 leading-snug">${h}</p><p class="flex items-center gap-2 text-[14.5px] font-semibold text-maroon mt-3">${ic('map-pin','size-[18px] flex-none')}±${m} m ke ${x}</p></div></li>`).join('');

/* ---------- Poster ---------- */
const PO=[['o1','Jejak Kasih Haji 1449H'],['o2','Jejak Kasih Haji Makkah Towers'],['o6','Umrah Ramadhan 1448H'],['o5','Sebulan Ramadhan 1448H'],['o7','Syawal fullboard'],['o8','Syawal tanpa makan'],['o4','Umrah Bersama 1449H'],['o3','New Season 1449H'],['o9','Musim 1448H, Januari 2027']];
$('#uPoster').innerHTML=PO.map(([i,t])=>`<li class="w-[230px] sm:w-[256px] flex-none snap-start"><button data-z="${i}" class="group block w-full text-left" aria-label="Besarkan poster ${t}"><span class="block rounded-[16px] overflow-hidden border border-gold/35 shadow-xl"><img data-i="${i}" alt="" class="w-full aspect-[900/1273] object-cover transition duration-500 group-hover:scale-[1.03]"></span><span class="block font-head font-bold text-[15px] leading-snug mt-3 group-hover:text-maroon">${t}</span></button></li>`).join('');
const dg=$('#zoom');$$('[data-z]').forEach(b=>b.onclick=()=>{const t=PO.find(p=>p[0]===b.dataset.z)[1];$('#zT').textContent=t;$('#zI').src=IMG[b.dataset.z];$('#zI').alt='Poster '+t;$('#zW').href=wa(`Salam KRS Travel, saya berminat dengan pakej umrah ${t}.`);dg.showModal();dg.scrollTop=0});
$('#zX').onclick=()=>dg.close();dg.onclick=e=>{if(e.target===dg)dg.close()};

{{line:$('#incl')}}
$('#uStep').innerHTML=[['Pilih pakej','Semak tarikh, hotel dan harga bilik, kemudian hubungi kami untuk tempat yang masih ada.'],['Daftar dan deposit','Isi borang pendaftaran, serahkan dokumen dan bayar deposit RM500 seorang.'],['Visa dan vaksin','Kami uruskan visa. Anda lengkapkan vaksin meningitis dan <a class="font-semibold text-maroon underline underline-offset-4" href="visa.html">biometrik Saudi Visa Bio</a>.'],['Kursus dan berlepas','Hadiri kursus umrah, terima buku panduan dan berlepas bersama rombongan.']].map(([h,d],i)=>`<li class="card !bg-white/90 !rounded-[20px] p-6"><b class="font-head font-extrabold text-[34px] leading-none text-gold" aria-hidden="true">${i+1}</b><h3 class="text-[17.5px] mt-3">${h}</h3><p class="text-[14.8px] leading-[1.6] text-soft mt-1">${d}</p></li>`).join('');
{{line:$('#team')}}
{{js:Menu}}
/* Pautan umrah.html#ramadhan dan seumpamanya terus menapis jadual */
const HK={'jejak-kasih-haji':'jejak',ramadhan:'ramadhan',syawal:'syawal','umrah-bersama':'musim'};
const hash=()=>{const h=location.hash.slice(1);if(HK[h]){kind=HK[h];mon='';all=false}jad();if(HK[h])$('#jadual').scrollIntoView();else if(h)document.getElementById(h)?.scrollIntoView()};
addEventListener('hashchange',()=>{if(HK[location.hash.slice(1)])hash()});
paint();hash();
