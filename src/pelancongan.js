/* ---------- Halaman Pelancongan: kandungan daripada krstravel.com.my/pelancongan ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
/* Borang: semua mesej ke ibu pejabat. ?d=balkan memilih destinasi terus */
const DS=__AGENTS__;
$('#qProg').innerHTML=[...DS,['','Dalam negara, destinasi lain'],['','Luar negara, destinasi lain'],['','Pakej rombongan']].map(([i,n])=>`<option data-d="${i}">${n}</option>`).join('');
const dp=new URLSearchParams(location.search).get('d'),dn=DS.find(x=>x[0]===dp);if(dn)$('#qProg').value=dn[1];
const send=e=>{const v=i=>$('#'+i).value.trim(),bad=(i,t)=>{e.preventDefault();$('#qErr').textContent=t;$('#'+i).setAttribute('aria-invalid','true');$('#'+i).focus()};
 $$('#form [aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 if(v('qName').length<2)return bad('qName','Sila isi nama penuh anda.');
 if(v('qPhone').replace(/\D/g,'').length<9)return bad('qPhone','Sila isi nombor telefon yang lengkap.');
 $('#qErr').textContent='';const a=$('#qSend');a.target='_blank';a.rel='noopener';
 a.href=wa(`Salam KRS Travel.\nNama: ${v('qName')}\nTelefon: ${v('qPhone')}\nDestinasi: ${v('qProg')}\nBilangan: ${v('qPax')}${v('qMsg')?`\nPesanan: ${v('qMsg')}`:''}`)};
{{line:$('#qSend').href=}}
$('#qSend').href='#borang';
{{line:$('#form').onkeydown=}}
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
