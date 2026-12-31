/* ---------- Pilihan hotel dan harga bilik umrah, dikongsi oleh umrah.js dan umrah-pakej.js ---------- */
/* pilihan: n nama, m [Makkah, meter], d [Madinah, meter], f fullboard, p [bilik, harga] */
const NK=['Nusk Al Eiman atau Concorde Dar Al Khair',80],TI=(a,b,c)=>[['Ber-4',a],['Ber-3',b],['Ber-2',c]];
const MK={ma:['Snood Ajyad atau Anwar Al Deafah','350–450'],ka:['Azka Al Safa atau Al Olayan Ajyad',150],mq:['Makkah Tower',50]};
const TG=(a,b,c)=>[['Mandhi',MK.ma,a],['Kabsah',MK.ka,b],['Maqlubah',MK.mq,c]].map(([n,m,p])=>({n,m,d:NK,f:1,p:TI(...p)}));
const T={
 musim:[{n:'Bersama',m:['Dallah Ajyad atau Wahat Al Deafah',650],d:['Rua Al Deafah',400],f:0,p:[['Ber-4/5',6850],['Ber-3',7350],['Ber-2',8350]]},...TG([7950,8650,9450],[8650,9450,10650],[9750,10550,11750])],
 'Syawal Fullboard':TG([8098,8598,9398],[8698,9198,9898],[9598,9998,11198])};
const NT={musim:c=>`Bersama tidak termasuk makan (tambah RM800). Mandhi, Kabsah dan Maqlubah ialah pakej New Season fullboard. Semua pilihan percuma ziarah dan bermalam di Taif.${c?` Caj musim puncak ${rm(c)} seorang belum termasuk dalam harga.`:''}`,'Syawal Fullboard':()=>'Percuma bermalam dan ziarah Taif.'};
const MD={'Wahat Al Deafah':400,'Makkah Tower':80,'Snood Ajyad':80,'Dallah Ajyad':400};
const now=new Date(),day=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
const R=J.map((j,i)=>{const t=T[j.t]||T[j.k];return{...j,i,g:parseInt(j.h),n:t?(NT[j.t]||NT[j.k])(j.c):j.n,o:t||[{m:[j.x[0],j.x[2]],d:[j.x[1],MD[j.x[0]]],f:!j.nm,p:j.p.map(([l,p])=>[l.replace(/^Bilik (ber-)?(\S+).*/,(_,b,n)=>'Ber-'+n),p])}]}}).filter(r=>r.d>day);
/* nama fail halaman butiran: umrah/<slug>.html, senarai dalam umrah-pakej.json */
R.forEach(r=>r.u=r.k==='musim'?'musim-1449h':r.k==='jejak'?`jejak-kasih-haji-${/Towers/.test(r.t)?'makkah-towers-':''}${r.g}-hari`:r.t.toLowerCase().replace(/ /g,'-'));
const low=r=>Math.min(...r.o.flatMap(o=>o.p.map(p=>p[1]))),of=k=>R.filter(r=>k==='semua'||r.k===k);

const htl=o=>[['Makkah',o.m,'Masjidil Haram'],['Madinah',o.d,'Masjid Nabawi']].map(([k,[n,m],x])=>`<dt>${k}</dt><dd>${n}<span class="block text-[13px] font-normal text-soft">±${m} m ke ${x}</span></dd>`).join('');
const cost=o=>`<span class="text-[12.5px] text-soft">dari</span> <b class="font-head font-extrabold text-[22px] text-maroon tracking-[-.02em]">${rm(o.p[0][1])}</b><span class="block text-[12.5px] text-soft">seorang, bilik ${o.p[0][0].toLowerCase()}</span>`;
const tick=(r,o)=>`<span class="tag ${o.f?'tag-ok':''}">${o.f?'Fullboard':'Tanpa makan'}</span>${r.c?`<span class="tag tag-hot">Caj puncak +${rm(r.c)}</span>`:''}`;
