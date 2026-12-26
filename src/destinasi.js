/* ---------- Halaman destinasi: satu reka bentuk, kandungan daripada destinasi.json ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
const hr=$$('.k-it details'),bk=$('#buka');bk.onclick=()=>{const o=hr.some(d=>!d.open);hr.forEach(d=>d.open=o)};
hr.forEach(d=>d.ontoggle=()=>bk.textContent=hr.some(d=>!d.open)?'Buka semua hari':'Tutup semua hari');
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='../index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
