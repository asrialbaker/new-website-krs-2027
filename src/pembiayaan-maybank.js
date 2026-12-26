/* ---------- Halaman Pembiayaan Maybank ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
const dg=$('#zoom');$('#pB').onclick=()=>{dg.showModal();dg.scrollTop=0};$('#zX').onclick=()=>dg.close();dg.onclick=e=>{if(e.target===dg)dg.close()};
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
