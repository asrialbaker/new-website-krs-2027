import shutil
import re,json,base64,io,os,glob
from PIL import Image,ImageOps
R=os.path.join(os.environ.get('WEBKRS','../../webkrs' if os.path.isdir('../../webkrs') else '../../asrialbaker/webkrs'),'site-live/images/')
def enc(f,w,h=None,q=74,alpha=False,crop=None):
    m=Image.open(R+f)
    m=m.convert('RGBA' if alpha else 'RGB')
    if crop:W,H=m.size;m=m.crop([int(crop[0]*W),int(crop[1]*H),int(crop[2]*W),int(crop[3]*H)])
    if h: m=ImageOps.fit(m,(min(w,m.width),int(min(w,m.width)*h/w)),centering=(.5,.35))
    else: m.thumbnail((w,9999))
    b=io.BytesIO();m.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
I={}
I['logo']=enc('logo/krs-travel-mark.webp',400,q=85,alpha=True)
I['logoTop']='data:image/webp;base64,'+base64.b64encode(open('assets/logo-atas.webp','rb').read()).decode()  # logo berbingkai di kiri atas setiap halaman
I['hero']='data:image/webp;base64,'+base64.b64encode(open('assets/hero-nabawi.webp','rb').read()).decode()  # foto Sulthan Auliya, Unsplash License: unsplash.com/photos/rzzS0_pMsD0
for k,f in dict(s1='slider/slaid-makkah-towers-1449h.jpg',s2='slider/slaid-jejak-kasih-haji-09h07m-bilik-5-rm4955.webp',s3='slider/slaid-syawal-fullboard-1448h-iu00631.jpg',s4='slider/slaid-ramadhan-1448h.webp').items(): I[k]=enc(f,1600,q=80)
I['m4']=enc('umrah/pakej-umrah-ramadhan-1448h.webp',800,q=68)
def aset(f): return 'data:image/webp;base64,'+base64.b64encode(open(f'assets/{f}.webp','rb').read()).decode()
for k,f in dict(m1='jejak-kasih-haji-makkah-towers',m2='jejak-kasih-haji-9-hari',m3='syawal-fullboard').items(): I[k]=aset('poster-'+f)  # poster segi empat sama
for k,f in dict(p1='umrah/umrah-hero.jpg',p2='haji/hero-haji-1447.webp',p3='hotel/nusk-al-eiman-1.webp',p4='hotel/makkah-tower-1.webp',p5='hotel/grand-millennium-al-haram-1.webp',p6='hotel/makkah-hotel-1.webp',t1='pelancongan/uzbekistan.jpg',t2='pelancongan/balkan.jpg',t3='pelancongan/yunnan.jpg',t4='pelancongan/south-korea.jpg',g1='galeri/kumpulan-umrah-16-julai-2026.webp',g2='galeri/kumpulan-umrah-13-julai-2026.webp',g3='galeri/rombongan-jemaah-krs-travel.webp',g4='galeri/kumpulan-haji-cf207-15-mei-2026.webp',g5='galeri/kumpulan-haji-kt76b-11-mei-2026.webp',g6='haji/galeri-1446-1.webp',g7='haji/istimewa-1448-ziarah.webp',g8='galeri/kursus-selangkah-ke-tanah-suci-april-2026.webp').items(): I[k]=enc(f,540,540)
for k,f in dict(v1='yt-testimoni-umrah-julai-2026-1',v2='yt-testimoni-umrah-oman-air-16-julai-2026-1',v3='youtube-testimoni-haji-1446h-poster',v4='yt-testimoni-umrah-julai-2026-2',v5='yt-testimoni-umrah-julai-2026-3',v6='yt-testimoni-jemaah-19-ogos-2025').items(): I[k]=enc('galeri/'+f+'.webp',260,350)
I['tiktok']='data:image/webp;base64,'+base64.b64encode(open('assets/tiktok-terkini.webp','rb').read()).decode()  # 9 siaran TikTok terkini, diambil 23 Dis 2026
# potret pegawai: bahagian wajah poster rasmi
for k,f in dict(a1='muhammad-yusdi',a2='noor-saidanatul-akmal',a3='nur-aleia-qahirah').items(): I[k]=enc('tentang/pegawai-'+f+'.webp',400,crop=(.04,.2,.505,.735),q=82)
L=[('malaysia-airlines','Malaysia Airlines'),('saudia','Saudia'),('oman-air','Oman Air'),('flynas','flynas'),('emirates','Emirates'),('iata','IATA'),('matta','MATTA'),('tourism-malaysia','Tourism Malaysia'),('papuh','PAPUH'),('bumitra','BUMITRA'),('mfa','Persatuan Francais Malaysia'),('salam-baitullah','Salam Baitullah')]
LG=[]
for i,(f,n) in enumerate(L): I[f'l{i}']=enc(f'rakan/{f}.webp',300,q=85,alpha=True);LG.append([f'l{i}',n])
A=[]
for a in json.load(open('agents.json',encoding='utf8')):
    f,n,s,w=a['foto'],a['nama'],a['negeri'],a['telefon'];k=f'e{len(A)}';I[k]=enc(f'ejen/{f}.webp',200,q=74);A.append(dict(i=k,n=n,s=s,w='6'+re.sub(r'\D','',w),t=w,f=f))
names='chevron-down chevron-left chevron-right arrow-right menu shield-check map-pin users book-open calendar-days plane plane-takeoff building-2 utensils bus luggage droplets file-check copy play check x mail phone at-sign wallet bed-double list-checks compass circle-x circle-question-mark clock search'.split()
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
T=open('template.html',encoding='utf8').read();HOT=open('hot.js').read()
# UMRAH=0 mengeluarkan halaman Umrah; OUT menukar folder hasil
UMRAH=os.environ.get('UMRAH','1')=='1';OUT=os.environ.get('OUT','..')+'/'
def write(name,h,imgs,agents):
    imgs={'logoTop':I['logoTop'],**imgs}
    h=h.replace('__UMRAH_LINK__','href="umrah.html"' if UMRAH else 'href="#pakej" data-prog="umrah"' if name=='index.html' else 'href="index.html#umrah"').replace('__UMRAH__','true' if UMRAH else 'false')
    h=re.sub(r'__faq:([\w-]*):([^_]+)__',lambda m:f'<a class="pil" href="soalan-lazim.html{"#"+m[1] if m[1] else ""}">__ic:circle-question-mark__{m[2]}</a>',h)
    h=re.sub(r'__ic:([\w-]+?)(?::([^_]*?))?__',lambda m:f'<svg class="{m[2] or ""}" aria-hidden="true"><use href="#i-{m[1]}"/></svg>',h)
    h=h.replace('__HOT__',HOT).replace('__SPRITE__',sp).replace('__LOGOS__',json.dumps(LG)).replace('__AGENTS__',json.dumps(agents,ensure_ascii=False)).replace('__IMAGES__',json.dumps(imgs))
    open(OUT+name,'w',encoding='utf8').write(h);print(name,len(h)//1024,'KB')
write('index.html',T,{k:v for k,v in I.items() if not re.match(r'e\d+$',k)},[])

# ---------- Halaman lain: guna semula bahagian daripada template.html ----------
def part(n): return re.search(r'<!-- =+ '+n+r' =+ -->.*?(?=<!-- =+ |</main>)',T,re.S)[0]
def js(n): return re.search(r'/\* -+ '+n+r'.*?-+ \*/\n.*?(?=/\* -+ |\nconst hs=)',T,re.S)[0]
def lines(p,k=1):
    L=T.split('\n');i=next(i for i,l in enumerate(L) if l.startswith(p));return '\n'.join(L[i:i+k])
def page(name,src,script,title,search,imgs,nav,light=False,data=None):
    main=re.sub(r'\{\{part:(\w+)\}\}',lambda m:part(m[1]),src if '\n' in src else open(src,encoding='utf8').read())
    s=open(script,encoding='utf8').read()
    s=re.sub(r'\{\{file:([\w.-]+)\}\}',lambda m:open(m[1],encoding='utf8').read(),s)
    s=s.replace('{{haji:PK}}',re.search(r'const PK=\[.*?\}\];',open('haji.js',encoding='utf8').read(),re.S)[0]) if '{{haji:PK}}' in s else s
    s=re.sub(r'\{\{js:(\w+)\}\}',lambda m:js(m[1]),s);s=re.sub(r'\{\{lines:(.+):(\d+)\}\}',lambda m:lines(m[1],int(m[2])),s);s=re.sub(r'\{\{line:(.+)\}\}',lambda m:lines(m[1]),s)
    pre=T[T.index('<script>\n{')+10:T.index('/* ---------- Data')]
    head=T[:T.index('<!-- ============ HEADER')];hd=part('HEADER').split('<main>')[0];ft=T[T.index('<!-- ============ FOOTER'):T.index('<script id="images"')]
    head=re.sub(r'<title>.*?</title>',f'<title>{title}</title>',head);head=re.sub(r'(<meta name="claude:search" content=")[^"]*',lambda m:m[1]+search,head)
    ids=set(re.findall(r'\bid="([\w-]+)"',main))
    def fix(x):
        x=re.sub(r'href="#pakej" data-prog="(\w+)"',r'href="index.html#\1"',x)
        x=x.replace('href="#utama" aria-current="page"','href="index.html"').replace('href="#utama"','href="index.html"')
        return re.sub(r'href="#([\w-]+)"',lambda m:m[0] if m[1] in ids else f'href="index.html#{m[1]}"',x)
    hd=fix(hd).replace(f'<button class="navl max-xl:w-full max-xl:justify-between" aria-expanded="false">{nav} ',f'<button aria-current="true" class="navl max-xl:w-full max-xl:justify-between" aria-expanded="false">{nav} ')
    hd=hd.replace(f'<a class="navl" href="{name}">',f'<a class="navl" href="{name}" aria-current="page">')
    if light:
        hd=re.sub(r'<header class="[^"]*" style="[^"]*">','<header class="hdw sticky top-0 z-50 bg-white text-ink shadow-[0_1px_0_rgba(201,162,75,.35),0_14px_30px_-26px_rgba(74,3,7,.5)]">',hd)
        hd=hd.replace('border-white/45 bg-black/25','border-gold/50 bg-cream').replace('bg-white/95 text-[#740b15]','bg-maroon text-white').replace('hover:bg-white hover:-translate-y-px','hover:bg-[#61070f] hover:-translate-y-px')
        head=head.replace('</head>','<style>html{scroll-padding-top:104px}</style>\n</head>')
    if name=='haji.html':
        ft=ft.replace('data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej umrah." class="fixed','data-wa="Salam, saya ingin bertanya tentang Pakej Haji PJH 1448H." data-no="60145056295" class="fixed').replace('Tanya pakej umrah','Tanya pakej haji')
    if name=='ejen/_profil.html':
        hd=hd.replace('<a class="navl" href="ejen.html">','<a class="navl" href="ejen.html" aria-current="page">')
        ej='data-wa="Salam @@N@@, saya ingin bertanya tentang pakej KRS Travel." data-no="@@W@@"'
        hd,n=re.subn(r'data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej\."',ej,hd);assert n==1,n
        ft=ft.replace('data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej umrah." class="fixed',ej+' class="fixed').replace('Tanya pakej umrah','WhatsApp ejen').replace('Tanya pakej di WhatsApp','WhatsApp ejen')
        head=head.replace('</title>','</title>\n<meta name="description" content="@@N@@, ejen sah KRS Travel di @@S@@. Pakej umrah, haji, tiket penerbangan dan pelancongan. WhatsApp @@T@@.">\n<meta property="og:title" content="@@N@@, ejen KRS Travel @@S@@">\n<meta property="og:description" content="Pakej umrah, haji, tiket penerbangan dan pelancongan. WhatsApp @@T@@.">',1)
    if name.startswith('umrah/'): ft=re.sub(r'<a data-wa="[^"]*" class="fixed.*?</a>\n?','',ft,flags=re.S)  # bar bawah menggantikan butang WhatsApp
    if name=='pelancongan.html' or name.startswith('destinasi/'):
        hd=hd.replace('<a class="navl" href="pelancongan.html">','<a class="navl" href="pelancongan.html" aria-current="page">')
        ft=ft.replace('data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej umrah." class="fixed','data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej pelancongan." data-no="60177775401" class="fixed').replace('Tanya pakej umrah','Tanya pakej pelancongan').replace('Tanya pakej di WhatsApp','Tanya pakej pelancongan di WhatsApp')
    if name=='ticketing.html':
        ft=ft.replace('data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej umrah." class="fixed','data-wa="Salam KRS Travel, saya ingin minta sebut harga tiket penerbangan." data-no="60192903867" class="fixed').replace('Tanya pakej umrah','Tanya harga tiket').replace('Tanya pakej di WhatsApp','Tanya harga tiket di WhatsApp')
    if name=='404.html' or name.startswith('legal/'):
        ft=ft.replace('data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej umrah." class="fixed','data-wa="Salam KRS Travel, saya ada pertanyaan." class="fixed').replace('Tanya pakej umrah','Tanya kami').replace('Tanya pakej di WhatsApp','Tanya kami di WhatsApp')
    if name=='visa.html':
        ft=ft.replace('data-wa="Salam KRS Travel, saya ingin bertanya tentang pakej umrah." class="fixed','data-wa="Salam KRS Travel, saya ingin bertanya tentang urusan visa." class="fixed').replace('Tanya pakej umrah','Tanya urusan visa').replace('Tanya pakej di WhatsApp','Tanya urusan visa di WhatsApp')
    write(name,head+hd+'<main>\n'+main+'\n</main>\n\n'+fix(ft)+'<script id="images" type="application/json">__IMAGES__</script>\n<script>\n{'+pre+js('Data')+s+'}\n</script>\n<script type="module">__HOT__</script>\n</body>\n</html>\n',imgs,data or (A if name=='ejen.html' else []))

V={'logo':I['logo'],'hq':enc('tentang/krstravel-hq.webp',1100,q=78),'grp':enc('tentang/pejabat-krs-group.webp',900,q=78),'ceo':enc('tentang/ceo-hj-mohammad-ssunaibari.webp',520,q=84,alpha=True)}
for k,f in dict(d1='director-mohammad-yusoff-khalili',d2='director-ahmad-ridhwan').items(): V[k]=enc(f'tentang/{f}.webp',260,crop=(.15,.14,.85,.84),q=82)
for f in ('motac','pjh-1448h','pjh','pjh-1446h','iata','papuh','bumitra','mof','amal-1447h','usec-2022'): V['s-'+f]=enc(f'sijil/{f}.webp',900,q=66)
for k,f in dict(n1='kosmo-ceo-mohammad-ssunaibari',n2='yt-bicara-pakej-umrah-haji',n3='yt-nlko-tv9',n4='kosmo-amal-program-umrah-glc',n5='yt-selamat-pagi-malaysia-tv1',n6='astroawani-konsortium-umrah',n7='utusan-krs-tanggung-80-mangsa-umrah',n8='yt-video-korporat-krs-travel-1447h').items(): V[k]=enc(f'media/{f}.webp',560,q=74)
page('tentang-kami.html','tentang-kami.html','tentang-kami.js','Tentang KRS Travel','About page for KRS Travel, a Malaysian umrah and haji agency based in Seremban, in Bahasa Melayu. Company profile, vision and core values, history timeline, management team, licences and certificates to open, media coverage and branch offices with WhatsApp and map links.',V,'Tentang Kami',True)

page('hubungi-kami.html','hubungi-kami.html','hubungi-kami.js','Hubungi KRS Travel','Contact page for KRS Travel in Bahasa Melayu. Send an enquiry form that opens WhatsApp to the matching office, call or email the Seremban head office, and pick from eight offices to see each one on a map.',{'logo':I['logo'],'hq':V['hq'],'swjp':enc('tentang/swjp-balikpapan.webp',900,q=76)},'Hubungi',True)

Hj={'logo':I['logo'],'arafah':enc('haji/istimewa-1448-masyair.webp',900,q=78),'cert':enc('sijil/pjh-1448h.webp',1000,q=74),'majlis':enc('haji/lesen-1448-majlis-3.png',1100,q=78),
 'u1':enc('haji/pembimbing-shuhadak-mahmud-potret.webp',432,q=82,alpha=True),'u2':enc('haji/pembimbing-abu-huzaifa-potret.webp',432,q=82,alpha=True)}
for k,f in dict(mt1='makkah-tower-8',mt2='makkah-tower-9',mt3='makkah-tower-10',mv1='movenpick-hajar-tower-1',mv2='movenpick-hajar-tower-2',mv3='movenpick-hajar-tower-3',mh1='makkah-hotel-1',mh2='makkah-hotel-2',mh3='makkah-hotel-3',gm1='grand-millennium-al-haram-1',gm2='grand-millennium-al-haram-2',gm3='grand-millennium-al-haram-3',ds1='dar-al-salah-1',ds2='dar-al-salah-2').items(): Hj[k]=enc(f'hotel/{f}.webp',800,540,q=74)
for k,f in dict(k1='kursus',k2='pembimbing',k3='kelengkapan',k4='ziarah',k5='kuliah').items(): Hj[k]=enc(f'haji/istimewa-1448-{f}.webp',1000 if k=='k1' else 700,q=76)
page('haji.html','haji.html','haji.js','Pakej haji KRS Travel 1448H','Haji packages page for KRS Travel in Bahasa Melayu. Compare the Rotab, Ajwa and Ajwa Gold packages, switch room size to see each price, browse hotel photos, follow the haji journey day by day, read registration and cancellation terms, view the licence and message the haji unit on WhatsApp.',Hj,'Haji',True)

def qr(f):  # kod QR: satukan petak SVG menjadi satu laluan
    s=open(R+f'qr/{f}.svg').read();n=int(re.search(r'viewBox="0 0 (\d+)',s)[1])
    d=''.join(f'M{int(x)+1} {int(y)+1}h1v1h-1z' for x,y in re.findall(r'<rect x="(\d+)" y="(\d+)" width="1" height="1"',s))
    return 'data:image/svg+xml;base64,'+base64.b64encode(f'<svg xmlns="http://www.w3.org/2000/svg" width="350" height="350" viewBox="0 0 {n} {n}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h{n}v{n}H0z"/><path fill="#0e1c22" d="{d}"/></svg>'.encode()).decode()
Vi={'logo':I['logo'],'hero':enc('visa/visa-hero.webp',1100,q=78),'bioP':enc('visa/panduan-biometrik-visa-umrah.webp',1000,q=78),'asP':'data:image/webp;base64,'+base64.b64encode(open('assets/poster-visa-asean-1449h.webp','rb').read()).decode(),'tt':enc('galeri/tiktok-panduan-visa-umrah-pengimbasan.webp',300,q=76),'qr1':qr('saudi-visa-bio-app-store'),'qr2':qr('saudi-visa-bio-google-play')}
page('visa.html','visa.html','visa.js','Urusan visa KRS Travel','Visa services page for KRS Travel in Bahasa Melayu. Umrah, tourist and business visas, the document checklist, common reasons for rejection, a four step application process, Saudi Visa Bio download codes with a biometric guide, and umrah visas for seven ASEAN countries, with WhatsApp contact.',Vi,'Info',True)

Tk={'logo':I['logo'],'hero':enc('ticketing/hero-ticketing-malaysia-airlines.webp',1200,q=80),'pA':enc('rakan/ticketing-amal-malaysia-airlines-umrah-1448h-promo.webp',904,q=80),'pO':enc('rakan/ticketing-oman-air-flight-details.webp',904,q=80),'am1':enc('rakan/rakan-amal-sijil-strategic-umrah-partners-1448h.webp',900,q=78),'am2':enc('rakan/rakan-amal-menandatangani-kontrak-1448h.webp',900,q=78)}
for f in ('malaysia-airlines','saudia','oman-air','flynas','emirates','skyteam','iata'): Tk['r-'+f]=enc(f'rakan/{f}.webp',300,q=85,alpha=True)
page('ticketing.html','ticketing.html','ticketing.js','Ticketing KRS Travel','Flight ticket and hotel booking page for KRS Travel in Bahasa Melayu. Domestic, international and group tickets, hotels and corporate travel, umrah flight posters, the AMAL by Malaysia Airlines partnership, passenger details needed and four booking steps, with a WhatsApp quote request.',Tk,'Info',True)

Ej={'logo':I['logo'],'qr':enc('qr/pendaftaran-ejen-umrah.webp',450,q=88),'poster':enc('ejen/kempen-ejen-umrah-2026.webp',1200,q=76),**{a['i']:I[a['i']] for a in A}}
page('ejen.html','ejen.html','ejen.js','Ejen KRS Travel','Agent directory page for KRS Travel in Bahasa Melayu. Filter registered umrah agents by state, see each photo and WhatsApp number, and read the offer for becoming an umrah agent, with commission, a free umrah target and a registration code.',Ej,'Ejen KRS',True)

# Profil ejen: satu acuan, inline.py menjana ejen/<nama>.html bagi setiap ejen dalam agents.json
os.makedirs(OUT+'ejen/aset',exist_ok=True)
Pf={'logo':I['logo'],'logoTop':I['logoTop'],**{k:I[k] for k in ('p1','p2','p3','p4')}}
for k,f in dict(mt1='makkah-tower-8',mv1='movenpick-hajar-tower-1',mh1='makkah-hotel-1').items(): Pf[k]=enc(f'hotel/{f}.webp',800,500,q=74)
def fail(k,u,di='ejen/'):  # simpan imej sebagai fail kongsi
    e,b=re.match(r'data:image/([\w+]+);base64,(.*)',u,re.S).groups();p=f'aset/{k}.{e.split("+")[0]}';open(OUT+di+p,'wb').write(base64.b64decode(b));return p
Pf={k:fail(k,u) for k,u in Pf.items()}
for a in A: fail(a['f'],I[a['i']])
page('ejen/_profil.html','profil-ejen.html','profil-ejen.js','@@N@@, ejen KRS Travel @@S@@','Profile page of a KRS Travel agent in Bahasa Melayu. Shows the agent photo, state and WhatsApp number, the area covered, upcoming umrah packages with prices and dates, and the three haji packages with room prices.',{**Pf,'foto':'aset/@@F@@.webp'},'Ejen KRS',True)

# Pelancongan: halaman utama dan satu halaman bagi setiap destinasi dalam destinasi.json
D=json.load(open('destinasi.json',encoding='utf8'));wang=lambda n:f'RM{n:,}'
ALT={'uzbekistan':'Kubah biru madrasah di Dataran Registan, Samarkand','yunnan':'Rumah tradisional di lereng gunung Yunnan','turkiye':'Masjid Biru di Istanbul ketika senja','balkan':'Teluk berbatu dengan kayak di pantai Balkan','south-korea':'Bendera Korea Selatan di taman bandar','pulau-redang':'Pantai pasir putih dan laut biru Pulau Redang','pulau-perhentian':'Masjid terapung di Pulau Perhentian'}
def kad(d,to,big=False):  # kad destinasi
    lama='<span class="tag tag-hot absolute top-3.5 left-3.5 !text-[12px] !normal-case !tracking-normal !px-2.5 !py-1 shadow">Tanya tarikh baharu</span>' if d.get('x') else ''
    ci=''.join(f'<li class="flex gap-2.5">__ic:{i}:size-4 flex-none mt-0.5 text-bronze__<span>{t}</span></li>' for i,t in [('map-pin',d['b']),*([d['f'][0]] if not d.get('d') else []),*[('check',c) for c in d['c']]])
    return f'<li class="card !bg-white !rounded-[22px] overflow-hidden flex flex-col relative transition hover:-translate-y-1"><img data-i="{d["id"]}" alt="{ALT[d["id"]]}" loading="lazy" class="w-full aspect-[16/9] object-cover">{lama}<div class="p-5 sm:p-6 flex flex-col flex-1"><p class="text-[13.5px] font-semibold text-bronze">{d["h"].capitalize()}</p><h3 class="text-[21px] leading-snug mt-0.5">{d["n"]}</h3><ul class="grid gap-2 mt-3 mb-5 text-[14.2px] leading-snug text-soft">{ci}</ul><div class="mt-auto pt-4 border-t border-dashed border-gold/40 flex flex-wrap items-end justify-between gap-3"><p><span class="block text-[13px] text-soft">dari</span><b class="font-head font-extrabold text-[24px] leading-tight text-maroon tracking-[-.02em]">{wang(d["p"])}</b></p><a class="btn btn-sm btn-p" href="{to(d["id"])}" aria-label="Lihat pakej {d["n"]}">Lihat pakej</a></div></div></li>'
os.makedirs(OUT+'destinasi/aset',exist_ok=True)
foto={d['id']:enc(f'pelancongan/{d["id"]}.webp',1040,q=76) for d in D}
Pl={'logo':I['logo'],'hero':enc('pelancongan/pelancongan-hero.webp',1040,q=78),**{k:enc(f'pelancongan/domestik-{f}-full.webp',620,360,q=76) for k,f in dict(pantai='pulau-pantai',tinggi='tanah-tinggi',warisan='warisan-bandar').items()},**{k:'destinasi/'+fail(k,u,'destinasi/') for k,u in foto.items()}}
s=open('pelancongan.html',encoding='utf8').read()
for k,v in dict(luar=0,dalam=1).items(): s=s.replace(f'@@{k}@@',''.join(kad(d,lambda i:f'destinasi/{i}.html') for d in D if d.get('d',0)==v))
page('pelancongan.html',s,'pelancongan.js','Pakej pelancongan KRS Travel','Travel packages page for KRS Travel in Bahasa Melayu. Five overseas packages to Uzbekistan, Yunnan, Turkiye, the Balkans and South Korea, two island packages in Terengganu, custom group tours, what is usually included, booking steps and an enquiry form.',Pl,'Pelancongan',True,[[d['id'],d['n']] for d in D])

AC=open('destinasi.html',encoding='utf8').read();KS='<style>\n'+open('destinasi.css',encoding='utf8').read()+'</style>\n'
IK=dict(tentang='book-open',kenapa='check',aturcara='calendar-days',harga='wallet',penerbangan='plane',hotel='bed-double',termasuk='list-checks',pembatalan='circle-x',destinasi='compass',aktiviti='compass');IK['k-eta']='file-check'
for d in D:
    isi=pau='';lama=d.get('x')
    for i,h,f in d['s']:
        if i=='daftar':
            L=re.findall(r'<h3>(.*?)</h3>\s*<p>(.*?)</p>',f,re.S);assert len(L)==4,(d['id'],len(L));continue
        f=re.sub(r'<table class="k-tb">(?=(?:(?!</table>).)*colspan)','<table class="k-tb k-w">',f,flags=re.S)
        f=re.sub(r'<div class="k-tw">(?=\s*<table class="k-tb k-w">)','<div class="k-tw" tabindex="0" role="region" aria-label="Jadual harga">',f)
        if lama and i=='penerbangan': f=f'<div class="k-n"><strong>Untuk rujukan</strong>Jadual ini bagi keberangkatan {lama} yang telah berlepas. Penerbangan dan waktu bagi tarikh baharu akan disahkan semasa tempahan.</div>'+f
        if lama and i=='harga': f=f'<div class="k-n"><strong>Harga boleh berubah</strong>Harga di bawah ialah harga bagi keberangkatan {lama}. Tanya kami untuk harga tarikh baharu.</div>'+f
        bt='<button id="buka" type="button" class="ml-auto min-h-10 text-[14px] font-semibold text-maroon hover:underline underline-offset-4 whitespace-nowrap">Buka semua hari</button>' if i=='aturcara' else ''
        isi+=f'<section id="{i}" class="card !rounded-[24px] !bg-white/85 overflow-hidden min-w-0"><header class="flex items-center gap-3.5 px-5 sm:px-6 py-3.5 border-b border-gold/25"><span class="ibox !size-9 !rounded-[10px] [&_svg]:!size-[18px]">__ic:{IK[i]}__</span><h2 class="text-[18px] sm:text-[19px]">{h}</h2>{bt}</header><div class="k">{f}</div></section>\n'
        pau+=f'<a href="#{i}">{h}</a>'
    lang=''.join(f'<li class="card !bg-white/90 !rounded-[20px] p-6"><b class="font-head font-extrabold text-[34px] leading-none text-gold" aria-hidden="true">{n}</b><h3 class="text-[17.5px] mt-3">{a}</h3><p class="text-[14.8px] leading-[1.6] text-soft mt-1">{b}</p></li>' for n,(a,b) in enumerate(L,1))
    q=[x for x in D if x is not d];q=sorted(q,key=lambda x:(x.get('d',0)!=d.get('d',0),bool(x.get('x'))))[:3]
    V2=dict(id=d['id'],n=d['n'],h=d['h'],l=d['l'],alt=ALT[d['id']],p=wang(d['p']),pn=d['pn'],isi=isi,pautan=pau,langkah=lang,jenis='Dalam negara' if d.get('d') else 'Luar negara',
      lain=''.join(kad(x,lambda i:f'./{i}.html') for x in q),
      fakta=''.join(f'<li class="card !bg-white/90"><span class="ibox !size-10 !rounded-[11px] flex-none [&_svg]:!size-5">__ic:{i}__</span><b>{t}</b></li>' for i,t in d['f']),
      status=f'<div class="rounded-[14px] bg-[#f6ecd6] border border-gold/40 px-4 py-3 mb-4 text-[14px] leading-[1.5]"><b class="block font-semibold text-maroon">Tarikh {lama} telah berlepas</b>Hubungi kami untuk tarikh seterusnya.</div>' if lama else '')
    h=KS+AC
    for k,v in V2.items(): h=h.replace(f'@@{k}@@',v)
    assert '@@' not in h,re.findall('@@.{20}',h)
    page(f'destinasi/{d["id"]}.html',h,'destinasi.js',f'Pakej {d["n"]}, {d["h"]} | KRS Travel',f'{d["n"]} travel package page for KRS Travel in Bahasa Melayu, with the day by day itinerary, prices, hotels, what is included and how to register.',{'logo':fail('logo',I['logo'],'destinasi/'),'logoTop':fail('logoTop',I['logoTop'],'destinasi/'),**{x['id']:f'aset/{x["id"]}.webp' for x in [d,*q]}},'Pelancongan',True)

Fq={'logo':I['logo'],'hero':enc('faq/konsultasi-perjalanan.jpg',1100,crop=(.4,0,1,1),q=78)}
page('soalan-lazim.html','soalan-lazim.html','soalan-lazim.js','Soalan lazim KRS Travel','Frequently asked questions page for KRS Travel in Bahasa Melayu. Search or choose a topic: umrah, haji, seven travel destinations, flight tickets, visa and vaccines, and Maybank financing, with a WhatsApp number for each department.',Fq,'Info',True)

Mb={'logo':I['logo'],'hero':enc('pembiayaan/pembiayaan-haji-umrah-hero.png',1100,q=78),'info':enc('pembiayaan/hukum-berhutang-haji-mufti-selangor.png',940,q=82)}
page('pembiayaan-maybank.html','pembiayaan-maybank.html','pembiayaan-maybank.js','Pembiayaan haji dan umrah Maybank | KRS Travel','Maybank Islamic haji and umrah financing page for KRS Travel in Bahasa Melayu. Safa and Marwa eligibility and limits, profit rate and charges, shariah guidance from the muftis, documents and official Maybank forms, and three steps to apply.',Mb,'Info',True)

# Galeri: album dalam galeri.json, foto disimpan dalam galeri/aset
shutil.rmtree(OUT+'galeri/aset',ignore_errors=True);os.makedirs(OUT+'galeri/aset')
def gambar(f,n,w,h=None,c=None,q=78):
    m=Image.open(R+f).convert('RGB')
    if c:X,Y=m.size;m=m.crop([int(c[0]*X),int(c[1]*Y),int(c[2]*X),int(c[3]*Y)])
    if h:m=ImageOps.fit(m,(min(w,m.width),round(min(w,m.width)*h/w)),centering=(.5,.35))
    else:m.thumbnail((w,1200))
    m.save(OUT+f'galeri/aset/{n}.webp','WEBP',quality=q,method=6);return round(m.width/m.height,3)
G=[]
for a in json.load(open('galeri.json',encoding='utf8')):
    F=[]
    for i,(f,t,*c) in enumerate(a['f'],1):
        c=c[0] if c else None;n=f'{a["id"]}-{i}';F.append([n,gambar(f+'.webp',n,1500,c=c),t]);gambar(f+'.webp',n+'-k',200,144,c,72)
    k=a.get('c',0);f,t,*c=a['f'][k];gambar(f+'.webp',a['id']+'-muka',840,560,c[0] if c else None);G.append([a['id'],a['k'],a['t'],a['d'],k,F])
gambar('haji/galeri-1446-8.webp','hero',1600)
for n,f in dict(v1='fikri-zamri-madinah-honeymoon-umrah',v2='fikri-zamri-mekah-hajarul-aswad',v3='ea-lahai-umrah-krs-part1-makkah',v4='ea-lahai-umrah-krs-part2-madinah').items(): gambar(f'galeri/yt-{f}.webp',n,1280);gambar(f'galeri/yt-{f}.webp',n+'-k',280,158,q=74)
G=G[1:]+G[:1]  # album haji sudah dipaparkan besar di atas
page('galeri.html','galeri.html','galeri.js','Galeri jemaah KRS Travel','Photo and video gallery page for KRS Travel in Bahasa Melayu. Albums by event with a filter and full screen photo viewer: haji 1446H, umrah courses, departures from KLIA and a branch opening, plus four umrah travel videos from YouTube.',{'logo':I['logo']},'Info',True,G)

# Testimoni: senarai video dalam testimoni.json, gambar dalam testimoni/aset
shutil.rmtree(OUT+'testimoni/aset',ignore_errors=True);os.makedirs(OUT+'testimoni/aset');Tv=[]
for i,(y,t,k,th,f) in enumerate(json.load(open('testimoni.json',encoding='utf8')),1):
    m=Image.open(R+f'galeri/{f}.webp').convert('RGB')
    for n,w,h in((f'v{i}',540,960),(f'v{i}-k',90,146)): ImageOps.fit(m,(w,h)).save(OUT+f'testimoni/aset/{n}.webp','WEBP',quality=78,method=6)
    Tv.append([y,t,k,th,f'v{i}'])
page('testimoni.html','testimoni.html','testimoni.js','Testimoni jemaah KRS Travel','Testimonial page for KRS Travel in Bahasa Melayu. Eighteen upright YouTube videos of umrah and haji pilgrims, five featured on top, filtered by year, opening in a full screen player on the page.',{'logo':I['logo']},'Info',True,Tv)

# Halaman undang-undang: teks asal krstravel.com.my dalam legal.json, alamat sama seperti laman lama (legal/...)
import html as H
Lg=json.load(open('legal.json',encoding='utf8'));os.makedirs(OUT+'legal/aset',exist_ok=True)
for x in Lg:
    pt=lambda a,cls,isi,cur='':f'<a {cur}href="{a}" class="flex items-center min-h-11 px-4 rounded-xl {cls}">{isi}</a>'
    dok=''.join(pt(f'legal/{y["id"]}.html','font-head font-semibold text-[15px] '+('bg-maroon text-white' if y is x else 'hover:bg-cream'),H.escape(y['t']),'aria-current="page" ' if y is x else '') for y in Lg)
    many=len(x['s'])>1
    isi='<nav aria-label="Kandungan halaman" class="max-lg:hidden border-t border-gold/30 mt-3 pt-3">'+''.join(pt(f'#s{i}','text-[14px] text-soft hover:bg-cream hover:text-ink',f'{i}. {H.escape(t)}') for i,(t,_) in enumerate(x['s'],1))+'</nav>' if many else ''
    sek=''.join((f'<section id="s{i}" class="py-7 border-gold/30 [&+section]:border-t"><h2 class="font-head font-bold text-[21px] sm:text-[23px] mb-3">{i}. {H.escape(t)}</h2>' if many else '<section class="py-7">')+c+'</section>' for i,(t,c) in enumerate(x['s'],1))
    m=open('legal.html',encoding='utf8').read()
    for k,v in dict(T=H.escape(x['t']),D=x['d'],DOK=dok,ISI=isi,S=sek).items(): m=m.replace(f'@{k}@',v)
    page(f'legal/{x["id"]}.html',m,'legal.js',H.escape(x['t'])+' | KRS Travel','Legal page of KRS Travel in Bahasa Melayu: '+H.escape(x['t'])+'.',{'logo':I['logo']},'',True)
page('404.html','404.html','404.js','Halaman tidak dijumpai | KRS Travel','Page not found screen for KRS Travel in Bahasa Melayu, with links to the main pages.',{'logo':I['logo']},'',True)
h=open(OUT+'404.html',encoding='utf8').read();open(OUT+'404.html','w',encoding='utf8').write(h.replace('<title>','<meta name="robots" content="noindex">\n<title>',1))

if UMRAH and os.path.exists('umrah.html'):
    # Poster yang masih mencetak nombor MOTAC lama: betulkan kepada IU00631
    from PIL import ImageDraw,ImageFont
    def poster(f,box=None,fill=None):
        m=Image.open(R+f).convert('RGB').resize((900,1273))
        if box:
            d=ImageDraw.Draw(m);x0,y0,x1,y1=box;d.rounded_rectangle(box,8,fill=fill)
            ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',14);d.text(((x0+x1)/2,(y0+y1)/2),'No. Siri Kelulusan MOTAC: IU00631',font=ft,fill='white',anchor='mm')
        b=io.BytesIO();m.save(b,'WEBP',quality=70,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
    U={k:I[k] for k in ('logo','p1','p2','p3','p4','a1','a2','a3')}
    for k,f in dict(h1='makkah-tower-1',h2='azka-al-safa-4',h4='nusk-al-eiman-1').items(): U[k]=enc(f'hotel/{f}.webp',620,350)
    U['h3']='data:image/webp;base64,'+base64.b64encode(open('assets/hotel-snood-ajyad.webp','rb').read()).decode()
    for k,a in dict(o3=('umrah-new-season-1449h.png',),o4=('umrah-bersama-1449h.png',),
      o5=('pakej-umrah-sebulan-ramadhan-1448h.webp',(36,27,336,58),'#1d4a3c'),o6=('pakej-umrah-ramadhan-1448h.webp',(12,16,300,47),'#1d4a3c'),
      o9=('umrah-direct-flight-normal-season-1448h.webp',(0,30,346,62),'#e08a2c')).items(): U[k]=poster('umrah/'+a[0],*a[1:])
    for k,f in dict(o1='jejak-kasih-haji-9-hari',o1b='jejak-kasih-haji-12-hari',o1c='jejak-kasih-haji-19-hari',o2='jejak-kasih-haji-makkah-towers',o7='syawal-fullboard',o8='syawal-tanpa-makan').items(): U[k]=aset('poster-'+f)
    page('umrah.html','umrah.html','umrah.js','Pakej umrah KRS Travel','KRS Travel umrah packages page in Bahasa Melayu. Compare nine umrah packages by season with room price tables, hotel distances and official posters, filter departure dates, check what is included and send a WhatsApp enquiry. Cream, maroon and gold, matching the KRS Travel homepage.',U,'Umrah',True)

    # Halaman butiran: umrah/<pakej>.html, teks dalam umrah-pakej.json, reka bentuk dalam umrah-pakej.html dan umrah-pakej.js
    shutil.rmtree(OUT+'umrah/aset',ignore_errors=True);os.makedirs(OUT+'umrah/aset')
    F={k:fail(k,u,'umrah/') for k,u in {'logo':I['logo'],'logoTop':I['logoTop'],**{k:U[k] for k in U if re.match(r'[ho]\d$',k)}}.items()}
    UP=json.load(open('umrah-pakej.json',encoding='utf8'));KL=dict(jejak=('Jejak Kasih Haji','jejak-kasih-haji'),ramadhan=('Ramadhan','ramadhan'),syawal=('Syawal','syawal'),musim=('Musim 1449H','umrah-bersama'))
    for k,f in dict(h5='hotel-dallah-ajyad',h6='hotel-wahat-al-deafah',h7='hotel-rua-al-deafah').items(): shutil.copyfile(f'assets/{f}.webp',OUT+f'umrah/aset/{f}.webp');F[k]=f'aset/{f}.webp'
    for p in UP['pakej']:
        if p.get('f'):  # poster segi empat sama dalam assets/, menggantikan poster umum
            p['o']=p['f'];shutil.copyfile(f'assets/{p["f"]}.webp',OUT+f'umrah/aset/{p["f"]}.webp');F[p['f']]=f'aset/{p["f"]}.webp'
        if p['i']:
            L=UP['aturcara'][p['i']];at='Contoh aturcara'
            ac='<div class="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 mt-1"><p class="text-[14.5px] text-soft max-w-[52ch]">Berdasarkan rombongan KRS yang lalu. Urutan sebenar mengikut jadual penerbangan dan diberikan semasa kursus umrah.</p><button id="buka" type="button" class="min-h-11 text-[14px] font-semibold text-maroon underline underline-offset-4 whitespace-nowrap">Buka semua hari</button></div><div id="hari" class="grid gap-2.5 mt-4">'+''.join(f'<details {"open" if i<2 else ""} class="group rounded-[16px] border border-gold/30 bg-white"><summary class="flex items-center gap-4 min-h-14 px-3.5 py-2.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden"><span class="rounded-[10px] bg-maroon text-white font-head font-bold text-[13px] px-2.5 py-2 flex-none">Hari {i+1}</span><span class="font-head font-bold text-[15.5px] leading-snug">{h}</span>__ic:chevron-down:size-5 flex-none ml-auto text-maroon transition group-open:rotate-180__</summary><p class="px-4 pb-4 text-[14.8px] leading-[1.65] text-soft">{d}</p></details>' for i,(h,d) in enumerate(L))+'</div>'
        else:
            at='Ziarah dan aturcara'
            zi=[('Makkah','Arafah, Jabal Rahmah, Muzdalifah, Mina, Gua Thur, Ji\'ranah dan Hudaibiyah.'),('Madinah','Masjid Nabawi, Makam Rasulullah SAW, Masjid Quba, Bukit Uhud, ladang kurma, Masjid Qiblatain dan Masjid Tujuh.')]+([('Taif','Ziarah sekitar kota Taif.')] if any('Taif' in x for x in p['x']) else [])
            ac='<p class="text-[14.5px] text-soft mt-1">Tempat yang biasa diziarahi oleh rombongan KRS. Aturcara harian pakej ini diberikan semasa kursus umrah.</p><dl class="grid gap-4 mt-5">'+''.join(f'<div class="flex gap-3.5"><span class="ibox flex-none">__ic:map-pin__</span><div><dt class="font-head font-bold text-[16px]">{a}</dt><dd class="text-[14.8px] leading-[1.6] text-soft">{d}</dd></div></div>' for a,d in zi)+f'</dl><a class="btn btn-sm btn-wa mt-6" data-wa="Salam KRS Travel, boleh saya dapatkan aturcara penuh {p["n"]} ({p["h"]})?">__ic:wa__Minta aturcara penuh</a>'
        kl,hk=KL[p['k']];h=open('umrah-pakej.html',encoding='utf8').read()
        V=dict(pc='object-cover rounded-[12%_3%_12%_3%]' if p.get('f') else 'object-cover object-top rounded-[3%_12%_3%_12%]',n=p['n'],h=p['h'],l=p['l'],o=p['o'],kl=kl,hk=hk,at=at,aturcara=ac,lt='Tarikh berlepas yang lain.' if p['k']=='musim' else f'Pilihan {kl} yang lain.',json=json.dumps({k:p[k] for k in ('s','n','k','h','r','x','c','no')},ensure_ascii=False).replace('<','\\u003c'))
        for k,v in V.items(): h=h.replace(f'@@{k}@@',v)
        assert '@@' not in h
        page(f'umrah/{p["s"]}.html',h,'umrah-pakej.js',f'{p["n"]}, {p["h"]} | KRS Travel',f'{p["n"]} umrah package page for KRS Travel in Bahasa Melayu: departure date, room prices, hotels and distances, what is included, itinerary, registration steps and other dates.',{k:F[k] for k in ('logo','logoTop','h1','h2','h3','h4','h5','h6','h7',p['o'],*(('o3',) if p['k']=='musim' else ()))},'Umrah',True)

