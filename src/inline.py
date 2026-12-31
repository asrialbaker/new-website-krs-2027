import re,base64,subprocess
import os,json
OUT=os.environ.get('OUT','..')+'/'
DEST=['destinasi/'+d['id']+'.html' for d in json.load(open('destinasi.json',encoding='utf8'))]
UMRAH=['umrah/'+d['s']+'.html' for d in json.load(open('umrah-pakej.json',encoding='utf8'))['pakej']]
LEGAL=['legal/'+d['id']+'.html' for d in json.load(open('legal.json',encoding='utf8'))]
PAGES=[p for p in ('index.html','tentang-kami.html','hubungi-kami.html','haji.html','visa.html','ticketing.html','ejen.html','ejen/_profil.html','pelancongan.html','soalan-lazim.html','pembiayaan-maybank.html','galeri.html','testimoni.html',*DEST,*LEGAL,'404.html','umrah.html',*UMRAH) if os.path.exists(OUT+p)]
t=open('template.html',encoding='utf8').read()
m=re.search(r'<style type="text/tailwindcss">(.*?)</style>',t,re.S)
open('scan.html','w').write(re.sub(r'base64,[^"]*','',''.join(open(OUT+p,encoding='utf8').read() for p in PAGES)))
open('in.css','w').write('@import "tailwindcss" source(none);\n@source "./scan.html";\n'+m[1])
subprocess.run(['npx','@tailwindcss/cli','-i','in.css','-o','tw.css'],check=True)
css=open('tw.css').read()
f=''
for fam,p,ws in (('Poppins','poppins',(300,400,500,600,700)),('Plus Jakarta Sans','plus-jakarta-sans',(500,600,700,800))):
    for w in ws:
        b=base64.b64encode(open(f'node_modules/@fontsource/{p}/files/{p}-latin-{w}-normal.woff2','rb').read()).decode()
        f+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b}) format('woff2')}}\n"
for p in PAGES:
    h=open(OUT+p,encoding='utf8').read()
    h=re.sub(r'<style type="text/tailwindcss">.*?</style>',lambda _:'<style>/* Tailwind CSS v4.1.13, compiled */\n'+css+'</style>\n<style>'+f+'</style>',h,flags=re.S)
    h=re.sub(r'<script src="https://cdn[^>]*></script>\n','',h)
    h=re.sub(r'<link rel="(?:preconnect|stylesheet)"[^>]*>\n','',h)
    open(OUT+p,'w',encoding='utf8').write(h)
    print(p,len(h)//1024,'KB; external loads:',re.findall(r'<(?:script|link|img)[^>]*(?:src|href)="https?:[^"]*',h))

# Jana profil setiap ejen daripada acuan. CSS dan imej dikongsi dalam ejen/aset
import json,html
P=OUT+'ejen/_profil.html';h=open(P,encoding='utf8').read();css=[]
h=re.sub(r'<style>(.*?)</style>\n?',lambda m:css.append(m[1]) or '',h,flags=re.S).replace('</head>','<link rel="stylesheet" href="aset/profil.css">\n</head>')
open(OUT+'ejen/aset/profil.css','w',encoding='utf8').write('\n'.join(css))
h=re.sub(r'href="(?=(?:legal/)?[a-z-]+\.html)','href="../',h)
A=json.load(open('agents.json',encoding='utf8'));keep={a['foto']+'.html' for a in A}
for a in A:
    x=h
    for k,v in dict(N=a['nama'],S=a['negeri'],T=a['telefon'],W='6'+re.sub(r'\D','',a['telefon']),F=a['foto']).items(): x=x.replace(f'@@{k}@@',html.escape(v))
    assert '@@' not in x;open(OUT+'ejen/'+a['foto']+'.html','w',encoding='utf8').write(x)
os.remove(P)
for f in os.listdir(OUT+'ejen'):
    if f.endswith('.html') and f not in keep: os.remove(OUT+'ejen/'+f)
print(len(A),'profil ejen;',len(h)//1024,'KB setiap satu')

# Halaman destinasi: CSS dikongsi dalam destinasi/aset
for p in DEST:
    h=open(OUT+p,encoding='utf8').read();css=[]
    h=re.sub(r'<style>(.*?)</style>\n?',lambda m:css.append(m[1]) or '',h,flags=re.S).replace('</head>','<link rel="stylesheet" href="aset/destinasi.css">\n</head>')
    h=re.sub(r'href="(?=(?:legal/)?[a-z-]+\.html)','href="../',h).replace('href="./','href="')
    open(OUT+'destinasi/aset/destinasi.css','w',encoding='utf8').write('\n'.join(css));open(OUT+p,'w',encoding='utf8').write(h);print(p,len(h)//1024,'KB')
for f in os.listdir(OUT+'destinasi'):
    if f.endswith('.html') and 'destinasi/'+f not in DEST: os.remove(OUT+'destinasi/'+f)

# Halaman undang-undang: CSS dikongsi dalam legal/aset
for p in LEGAL:
    h=open(OUT+p,encoding='utf8').read();css=[]
    h=re.sub(r'<style>(.*?)</style>\n?',lambda m:css.append(m[1]) or '',h,flags=re.S).replace('</head>','<link rel="stylesheet" href="aset/legal.css">\n</head>')
    h=re.sub(r'href="(?=(?:legal/)?[a-z-]+\.html)','href="../',h)
    open(OUT+'legal/aset/legal.css','w',encoding='utf8').write('\n'.join(css));open(OUT+p,'w',encoding='utf8').write(h);print(p,len(h)//1024,'KB')

# Halaman butiran umrah: CSS dikongsi dalam umrah/aset
for p in UMRAH:
    if p not in PAGES: continue
    h=open(OUT+p,encoding='utf8').read();css=[]
    h=re.sub(r'<style>(.*?)</style>\n?',lambda m:css.append(m[1]) or '',h,flags=re.S).replace('</head>','<link rel="stylesheet" href="aset/umrah.css">\n</head>')
    h=re.sub(r'href="(?=(?:legal/)?[a-z-]+\.html)','href="../',h).replace('href="./','href="')
    open(OUT+'umrah/aset/umrah.css','w',encoding='utf8').write('\n'.join(css));open(OUT+p,'w',encoding='utf8').write(h);print(p,len(h)//1024,'KB')
