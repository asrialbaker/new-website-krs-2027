import re,json,base64,io,os,glob
from PIL import Image,ImageOps
R=os.path.join(os.environ.get('WEBKRS','../../webkrs'),'site-live/images/')
def enc(f,w,h=None,q=74,alpha=False,crop=None):
    m=Image.open(R+f)
    m=m.convert('RGBA' if alpha else 'RGB')
    if crop:W,H=m.size;m=m.crop([int(crop[0]*W),int(crop[1]*H),int(crop[2]*W),int(crop[3]*H)])
    if h: m=ImageOps.fit(m,(min(w,m.width),int(min(w,m.width)*h/w)),centering=(.5,.35))
    else: m.thumbnail((w,9999))
    b=io.BytesIO();m.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
I={}
I['logo']=enc('logo/krs-travel-mark.webp',400,q=85,alpha=True)
I['hero']=enc('umrah/umrah-hero.jpg',1200,q=80)
for k,f in dict(s1='slider/slaid-makkah-towers-1449h.jpg',s2='slider/slaid-jejak-kasih-haji-09h07m-bilik-5-rm4955.webp',s3='slider/slaid-syawal-fullboard-1448h-iu00631.jpg',s4='slider/slaid-ramadhan-1448h.webp').items(): I[k]=enc(f,1600,q=80)
for k,f in dict(m1='umrah/pakej-umrah-makkah-tower-1449h-jejak-kasih.png',m2='umrah/jejak-kasih-haji-semua-pakej-1449h.png',m3='umrah/pakej-umrah-syawal-1448h-fullboard-15-mac.png',m4='umrah/pakej-umrah-ramadhan-1448h.webp').items(): I[k]=enc(f,800,q=68)
for k,f in dict(p1='umrah/umrah-hero.jpg',p2='haji/hero-haji-1447.webp',p3='hotel/nusk-al-eiman-1.webp',p4='hotel/makkah-tower-1.webp',p5='hotel/grand-millennium-al-haram-1.webp',p6='hotel/makkah-hotel-1.webp',t1='pelancongan/uzbekistan.jpg',t2='pelancongan/balkan.jpg',t3='pelancongan/yunnan.jpg',t4='pelancongan/south-korea.jpg',g1='galeri/kumpulan-umrah-16-julai-2026.webp',g2='galeri/kumpulan-umrah-13-julai-2026.webp',g3='galeri/rombongan-jemaah-krs-travel.webp',g4='galeri/kumpulan-haji-cf207-15-mei-2026.webp',g5='galeri/kumpulan-haji-kt76b-11-mei-2026.webp',g6='haji/galeri-1446-1.webp',g7='haji/istimewa-1448-ziarah.webp',g8='galeri/kursus-selangkah-ke-tanah-suci-april-2026.webp').items(): I[k]=enc(f,540,540)
for k,f in dict(v1='yt-testimoni-umrah-julai-2026-1',v2='yt-testimoni-umrah-oman-air-16-julai-2026-1',v3='youtube-testimoni-haji-1446h-poster',v4='yt-testimoni-umrah-julai-2026-2',v5='yt-testimoni-umrah-julai-2026-3',v6='yt-testimoni-jemaah-19-ogos-2025').items(): I[k]=enc('galeri/'+f+'.webp',260,350)
# potret pegawai: bahagian wajah poster rasmi
for k,f in dict(a1='muhammad-yusdi',a2='noor-saidanatul-akmal',a3='nur-aleia-qahirah').items(): I[k]=enc('tentang/pegawai-'+f+'.webp',400,crop=(.04,.2,.505,.735),q=82)
L=[('malaysia-airlines','Malaysia Airlines'),('saudia','Saudia'),('oman-air','Oman Air'),('flynas','flynas'),('emirates','Emirates'),('iata','IATA'),('matta','MATTA'),('tourism-malaysia','Tourism Malaysia'),('papuh','PAPUH'),('bumitra','BUMITRA'),('mfa','Persatuan Francais Malaysia'),('salam-baitullah','Salam Baitullah')]
LG=[]
for i,(f,n) in enumerate(L): I[f'l{i}']=enc(f'rakan/{f}.webp',300,q=85,alpha=True);LG.append([f'l{i}',n])
A=[]
for a in json.load(open('agents.json',encoding='utf8')):
    f,n,s,w=a['foto'],a['nama'],a['negeri'],a['telefon'];k=f'e{len(A)}';I[k]=enc(f'ejen/{f}.webp',200,q=74);A.append(dict(i=k,n=n,s=s,w='6'+re.sub(r'\D','',w)))
names='chevron-down chevron-left chevron-right arrow-right menu shield-check map-pin users book-open calendar-days plane plane-takeoff building-2 utensils bus luggage droplets file-check copy play'.split()
sp=''
for n in names:
    s=open(f'node_modules/lucide-static/icons/{n}.svg').read();b=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S)[1]
    sp+=f'<symbol id="i-{n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{re.sub(chr(10)+" *","",b)}</symbol>'
own=dict(
 ig='<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
 fb='<path d="M17 3h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
 yt='<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="m10 9.200 5 2.800-5 2.800z"/>',
 tt='<path d="M10 11.500a4 4 0 1 0 4 4V3.500c.4 2.700 2.200 4.300 5 4.500"/>',
 wa='<path d="M3.500 20.500 4.800 16A8.700 8.700 0 1 1 8 19.200z"/><path d="M9 8.300c-.6.7-.7 1.600-.2 2.600a9 9 0 0 0 4.300 4.200c1 .4 1.900.3 2.500-.4l.3-.6-2-1.200-.9.8a6 6 0 0 1-2.700-2.600l.8-1-1.200-2z" fill="currentColor" stroke-width=".6"/>')
for n,b in own.items(): sp+=f'<symbol id="i-{n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{b}</symbol>'
h=open('template.html',encoding='utf8').read()
h=re.sub(r'__ic:([\w-]+?)(?::([^_]*?))?__',lambda m:f'<svg class="{m[2] or ""}" aria-hidden="true"><use href="#i-{m[1]}"/></svg>',h)
HOT=open('hot.js').read()
h=h.replace('__HOT__',HOT).replace('__SPRITE__',sp).replace('__LOGOS__',json.dumps(LG)).replace('__AGENTS__',json.dumps(A,ensure_ascii=False)).replace('__IMAGES__',json.dumps(I))
assert '__' not in re.sub(r'base64,[^"]*','',h).replace('__sp','') or print(set(re.findall(r'.{10}__.{10}',re.sub(r'base64,[^"]*','',h))))
open('../index.html','w',encoding='utf8').write(h);print(len(h)//1024,'KB')
