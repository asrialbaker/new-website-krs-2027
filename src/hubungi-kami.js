/* ---------- Halaman Hubungi Kami ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
{{file:offices.js}}
$('#aside').innerHTML=OF.slice(0,4).map(([n,a,t])=>`<li><h3 class="text-[17px]">${n}</h3><p class="text-[14.2px] leading-[1.6] text-[#d9c9ae] mt-1">${a}</p><a class="inline-flex items-center gap-2 min-h-11 mt-1 text-[15px] font-semibold text-[#8fe3ae] hover:text-white" data-wa="Salam KRS Travel, saya ingin bertanya." data-no="${telNo(t)}">${ic('wa','size-5')}${t}</a></li>`).join('');

/* ---------- Borang: padankan pertanyaan dengan pejabat ---------- */
{{line:$('#qState')}}
$('#qProg').innerHTML=['Pakej umrah','Umrah Ramadhan atau Syawal','Pakej haji PJH 1448H','Rombongan berkumpulan','Pelancongan dalam atau luar negara','Tiket penerbangan dan hotel','Visa','Menjadi ejen KRS','Lain-lain'].map(s=>`<option>${s}</option>`).join('');
const HQ=['Ibu pejabat Seremban','010-279 0458'],AMP=['Cawangan Ampang','011-1339 7467'],KB=['Cawangan Kota Bharu','011-2894 2323'];
const BY={'Selangor':AMP,'Kuala Lumpur':AMP,'Putrajaya':AMP,'Kelantan':KB,'Terengganu':KB};let near=null;
const to=()=>{const p=$('#qProg').value;if(/haji/.test(p))return ['Unit haji','014-505 6295'];if(/ejen/.test(p))return ['Unit ejen','011-1005 7095'];return near||BY[$('#qState').value]||HQ};
const showTo=()=>{const [n,t]=to();$('#qTo').innerHTML=`Mesej akan dihantar ke <b class="font-semibold">${n}</b>, ${t}.`};
$('#qState').onchange=()=>{near=null;showTo()};$('#qProg').onchange=showTo;showTo();
$('#qGeo').onclick=()=>{const s=$('#qErr'),b=$('#qGeo'),bad=()=>{b.disabled=false;s.textContent='Lokasi tidak dapat dikesan. Sila pilih negeri anda.'};s.textContent='';if(!navigator.geolocation)return bad();b.disabled=true;
 navigator.geolocation.getCurrentPosition(p=>{b.disabled=false;const {latitude:y,longitude:x}=p.coords;near=[[HQ,2.70,101.92],[AMP,3.15,101.76],[KB,6.12,102.24]].map(([o,a,c])=>[o,(a-y)**2+((c-x)*Math.cos(y*Math.PI/180))**2]).sort((a,c)=>a[1]-c[1])[0][0];showTo()},bad,{timeout:10000,maximumAge:6e5})};
const send=e=>{const v=i=>$('#'+i).value.trim(),bad=(i,t)=>{e.preventDefault();$('#qErr').textContent=t;$('#'+i).setAttribute('aria-invalid','true');$('#'+i).focus()};
 $$('#form [aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 if(v('qName').length<2)return bad('qName','Sila isi nama penuh anda.');
 if(v('qPhone').replace(/\D/g,'').length<9)return bad('qPhone','Sila isi nombor telefon yang lengkap.');
 $('#qErr').textContent='';const a=$('#qSend');a.target='_blank';a.rel='noopener';
 a.href=wa(`Salam KRS Travel.\nNama: ${v('qName')}\nTelefon: ${v('qPhone')}\nPertanyaan: ${v('qProg')}\nNegeri: ${v('qState')}\nBilangan: ${v('qPax')}${v('qMsg')?`\nPesanan: ${v('qMsg')}`:''}`,telNo(to()[1]))};
{{line:$('#qSend').href=}}
{{line:$('#form').onkeydown=}}

/* ---------- Lokasi dan peta ---------- */
/* Google Maps tidak boleh dibenamkan dalam pratonton Claude, jadi kad alamat dipaparkan di sana */
let mapOK=!/claude/.test(location.hostname),cur=0;
$('#ofN').textContent='8 di Malaysia, 1 di Indonesia';
$('#ofList').innerHTML=OF.map(([n,a],i)=>`<li><button data-o="${i}" class="group w-full h-full text-left flex gap-3.5 p-3.5 rounded-[18px] border-2 border-transparent bg-white/80 transition hover:bg-white aria-pressed:bg-white aria-pressed:border-maroon aria-pressed:shadow-lg"><span class="ibox group-aria-pressed:bg-none group-aria-pressed:bg-maroon group-aria-pressed:text-white">${ic('map-pin')}</span><span><b class="block font-head font-bold text-[16px] leading-snug">${n}</b><span class="block text-[13.6px] leading-[1.5] text-soft mt-0.5">${a.replace('&','&amp;')}</span></span></button></li>`).join('');
const office=i=>{cur=i;const [n,a,t,q]=OF[i];$$('#ofList button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.o===i));$('#mapN').textContent=n;$('#mapA').href=mp(q);const ph=i===0?'hq':i===7?'swjp':'';
 if(mapOK){let f=$('#map iframe');if(!f){$('#map').innerHTML='<iframe class="size-full border-0 block" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';f=$('#map iframe')}f.title='Peta '+n;f.src='https://maps.google.com/maps?q='+encodeURIComponent(q)+'&z=15&hl=ms&output=embed'}
 else{$('#map').innerHTML=`<div class="relative size-full ${ph?'':'khatam'} grid place-items-center text-center text-white">${ph?`<img data-i="${ph}" alt="" class="absolute inset-0 size-full object-cover"><div class="absolute inset-0 bg-deepest/65"></div>`:''}<div class="relative p-6 max-w-[440px]"><span class="mx-auto size-14 rounded-full bg-maroon grid place-items-center border-2 border-goldlt">${ic('map-pin','size-6')}</span><h3 class="text-[22px] mt-4">${n}</h3><p class="text-[15px] text-white/88 mt-1.5">${a.replace('&','&amp;')}</p><a class="btn btn-sm btn-gold mt-5" href="${mp(q)}" target="_blank" rel="noopener">Lihat arah</a></div></div>`;paint($('#map'))}};
document.addEventListener('securitypolicyviolation',e=>{if(mapOK&&/frame|child/.test(e.effectiveDirective)){mapOK=false;office(cur)}});
$('#ofList').onclick=e=>{const b=e.target.closest('button');if(!b)return;office(+b.dataset.o);if(innerWidth<1024)$('#map').scrollIntoView({behavior:how,block:'center'})};
office(0);
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
