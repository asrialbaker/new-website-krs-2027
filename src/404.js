/* ---------- Halaman 404 ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
paint();
/* Halaman ini muncul pada mana-mana alamat, jadi pautan perlu bermula dari akar laman */
const L=location,tdk=!/404(\.html)?$/.test(L.pathname),akar=!tdk?'':L.hostname.endsWith('github.io')?'/new-website-krs-2027/':'/';
$$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(/^[a-z-]+(\/[a-z-]+)?\.html/.test(h))a.setAttribute('href',akar+h)});
if(tdk){let p=L.pathname;try{p=decodeURIComponent(p)}catch(e){}$('#laluan').textContent=p}
