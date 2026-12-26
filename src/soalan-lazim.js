/* ---------- Halaman Soalan Lazim: kandungan daripada krstravel.com.my/soalan-lazim ---------- */
let kind='semua',mon='',all=false;const prog=()=>{},jad=()=>{};
{{line:const SOC=}}
{{line:$('#fSoc')}}
{{line:$('#copy')}}
{{line:const fq=}}
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,PAS='Pasport antarabangsa yang sah sekurang-kurangnya enam bulan dari tarikh berlepas.';
/* id, nama, tajuk, [pautan, teks], soalan. Soalan ketiga (d) ialah destinasi */
const TP=[
['umrah','Umrah','Pakej dan persediaan umrah.',['index.html#umrah','Lihat pakej umrah'],[
['Apakah jenis pakej umrah yang ditawarkan?','Pakej terkini yang ditawarkan:'+li(['Pakej Mandhi, Kabsah dan Maqlubah, 12 hari 10 malam','Umrah Ramadhan: Sambut, Tengah, Menuju Akhir dan Akhir, 12 hari 10 malam','Sebulan Ramadhan, 31 hari 30 malam','Umrah Syawal 1448H, 12 hari 10 malam, fullboard atau tanpa makan'])+'<p class="mt-3">Semua tarikh dan harga ada dalam <a href="index.html#jadual">jadual pakej</a>.</p>'],
['Apakah yang termasuk dalam pakej umrah saya?','Pakej umrah merangkumi:'+li(['Tiket penerbangan pergi balik','Visa umrah','Penginapan di Makkah dan Madinah mengikut pakej','Makanan fullboard, kecuali pakej tanpa makan','Bas untuk perjalanan dan ziarah seperti dalam aturcara','Mutawwif dan petugas berpengalaman','Kursus umrah dan buku panduan sebelum berlepas','Insurans berkelompok','Set kelengkapan umrah'])],
['Bolehkah saya memilih hotel dan jenis bilik?','Boleh, tertakluk kepada pakej dan kekosongan hotel semasa tempahan. Setiap pakej menawarkan bilik ber-2, ber-3 dan ber-4, serta ber-5 bagi Pakej Sebulan Ramadhan. Tempahan penginapan mesti disahkan melalui platform Nusuk supaya visa tidak ditolak.'],
['Berapakah deposit dan bila bayaran penuh perlu dibuat?','Deposit ialah RM500 seorang, dibayar semasa pendaftaran. Bayaran penuh perlu dijelaskan tidak kurang 40 hari sebelum tarikh berlepas, atau 50 hari jika membayar dengan cek. Pembayaran boleh dibuat secara tunai, cek, bank draf atau pemindahan wang atas nama KRS Travel Sdn Bhd.'],
['Apakah polisi pembatalan umrah?','Deposit tidak dikembalikan kecuali atas sebab yang munasabah. Bagi pembatalan selepas tempahan disahkan:'+li(['45 hari atau lebih awal: fi pentadbiran minimum RM30 atau 2% daripada harga pakej, mengikut mana yang lebih tinggi','Lebih 30 hari sebelum berlepas: separuh bayaran dikembalikan','8 hingga 30 hari: 25% dikembalikan','Kurang 8 hari: tiada bayaran dikembalikan'])+'<p class="mt-3">Syarat penuh ada di muka surat kedua borang pendaftaran.</p>'],
['Adakah wanita perlu ditemani mahram?','Tidak. Mahram tidak diwajibkan untuk menyertai pakej umrah kami.'],
['Adakah pakej termasuk mutawwif?','Ya. Semua pakej umrah dibimbing oleh mutawwif dan petugas berpengalaman, meliputi bimbingan umrah tiga kali serta ziarah di Makkah dan Madinah.'],
['Penerbangan apakah yang digunakan?','Pakej umrah 1448H menggunakan penerbangan terus AMAL by Malaysia Airlines. Pakej Sebulan Ramadhan menggunakan penerbangan terus Saudia.'],
['Apakah hidangan yang disediakan di Makkah dan Madinah?','Pakej fullboard menyediakan sarapan, makan tengah hari dan makan malam sepanjang berada di Tanah Suci. Pakej Mandhi, Kabsah dan Maqlubah turut menyediakan satu hidangan nasi Arab percuma mengikut nama pakej. Pakej Syawal juga ada pilihan tanpa makan.'],
['Apakah pengangkutan yang digunakan di Tanah Suci?','Bas berhawa dingin disediakan untuk semua perjalanan dan ziarah dalam aturcara, termasuk antara Makkah dan Madinah serta lawatan percuma ke Taif bagi pakej yang menawarkannya.'],
['Bilakah kursus umrah diadakan?','Setiap jemaah menghadiri kursus umrah sebelum berangkat dan menerima buku panduan. Tarikh dan lokasi dimaklumkan selepas pendaftaran disahkan.'],
['Perlukah saya mengambil insurans tambahan?','Insurans berkelompok sudah termasuk dalam setiap pakej umrah. Jemaah yang mempunyai keadaan kesihatan tertentu atau mahukan perlindungan lebih luas boleh mengambil insurans perjalanan tambahan.'],
['Bagaimana jika saya mempunyai masalah kesihatan?','Buat pemeriksaan kesihatan di klinik sebelum berangkat. Maklumkan keadaan kesihatan atau ubat-ubatan berkala semasa pendaftaran supaya petugas kami dapat membantu sepanjang perjalanan.'],
['Bila boleh memohon slot umrah dan permit Raudah?','Permohonan dibuat melalui aplikasi Nusuk selepas tiba di Tanah Suci atau berdekatan tarikh masuk, tertakluk kepada kuota harian pihak berkuasa Arab Saudi. Mutawwif kami membantu jemaah membuat tempahan slot Raudah.'],
['Adakah kadar khas untuk rombongan?','Ada, untuk syarikat, masjid dan surau, persatuan, sekolah serta keluarga besar. Hubungi kami untuk sebut harga rombongan.'],
['Adakah harga, tarikh dan aturcara boleh berubah?','Boleh, mengikut ketersediaan penerbangan dan hotel, kadar tukaran mata wang serta peraturan semasa Arab Saudi. Sebarang perubahan dimaklumkan kepada jemaah yang telah mendaftar.']]],
['haji','Haji','Pakej haji PJH 1448H.',['haji.html','Lihat pakej haji'],[
['Siapa yang layak menyertai pakej haji KRS?','Bakal haji yang telah menerima surat tawaran daripada Lembaga Tabung Haji bagi musim haji berkenaan, serta bakal haji yang membuat rayuan untuk menunaikan haji.'],
['Berapa lama tempoh perjalanan haji?','Rotab dan Ajwa 30 hingga 45 hari. Ajwa Gold 20 hingga 24 hari. Tempoh sebenar bergantung kepada jadual penerbangan yang diperuntukkan.'],
['Apakah pilihan bilik dan harganya?','Harga seorang jemaah bagi musim 1448H / 2027:'+li(['<b>Rotab:</b> ber-6 RM54,990, ber-5 RM58,990, ber-4 RM60,990','<b>Ajwa:</b> ber-4 RM65,900, ber-3 RM76,900, ber-2 RM81,900','<b>Ajwa Gold:</b> ber-4 RM136,000, ber-2 RM156,000, termasuk penerbangan komersial dan tren laju kelas perniagaan']) +'<p class="mt-3">Harga termasuk bayaran haji PJH sebanyak RM23,398 yang didebitkan daripada akaun Tabung Haji jemaah. Tabung Haji berhak mengenakan caj tambahan jika kos di Arab Saudi bertambah.</p>'],
['Bolehkah pakej Rotab dan Ajwa menggunakan penerbangan komersial?','Boleh, dengan tambahan RM20,000. Harga asal menggunakan penerbangan sewa khas Tabung Haji.'],
['Berapakah jarak hotel dari masjid?','Mengikut risalah rasmi 1448H, hotel seperti disenaraikan atau setaraf:'+li(['<b>Rotab:</b> Makkah Towers, 50 m dari Masjidil Haram','<b>Ajwa:</b> Mövenpick, 50 m dari Masjidil Haram','<b>Ajwa Gold:</b> Makkah Hotel, 50 m dari Masjidil Haram','<b>Madinah, semua pakej:</b> Grand Millennium Al Haram, 50 m dari Masjid Nabawi. Ajwa Gold menginap di Suite','<b>Aziziyah, semua pakej:</b> Dar Salah Hotel, 420 m dari Kompleks Jamarat, bilik berkumpulan'])],
['Adakah pakej haji dibimbing?','Ya. Setiap rombongan haji dibimbing oleh ustaz dan pakar rujuk sepanjang perjalanan ibadah.'],
['Apakah perkhidmatan tambahan yang disediakan?','Antaranya:'+li(['Kursus Haji Perdana sebelum berlepas','Set kelengkapan haji lebih 26 item secara percuma','Ziarah 14 tempat bersejarah','Kuliah dan pengisian sepanjang perjalanan','Majlis kesyukuran di Tanah Suci','Ibadah sunnah Tarwiyah, tertakluk kelulusan Kementerian Haji Arab Saudi','Takaful Perjalanan Haji dengan rawatan tanpa tunai'])]]],
['pelancongan','Pelancongan','Pakej pelancongan.',['pelancongan.html','Lihat pakej pelancongan'],[]],
['tiket','Tiket penerbangan','Tiket penerbangan dan hotel.',['ticketing.html','Lihat halaman ticketing'],[
['Adakah KRS Travel agensi berdaftar IATA?','Ya. KRS Travel Sdn Bhd (477239-X) ialah agensi pelancongan berlesen MOTAC (KPK/LKU 3590) dan ahli IATA.'],
['Boleh saya tempah tiket sahaja tanpa pakej?','Boleh. Perkhidmatan ticketing kami terbuka untuk tempahan tiket dan hotel secara berasingan.'],
['Bagaimana dengan tempahan kumpulan?','Kami menguruskan tempahan blok untuk rombongan sekolah, syarikat dan persatuan. Hubungi unit ticketing untuk kadar kumpulan.']]],
['visa','Visa dan vaksin','Visa umrah dan vaksin.',['visa.html','Lihat halaman visa'],[
['Apakah visa yang disediakan untuk jemaah umrah?','KRS Travel menguruskan visa umrah bagi semua jemaah pakej umrah.'],
['Berapa lama tempoh sah visa umrah?','Jemaah perlu masuk ke Arab Saudi dalam tempoh 30 hari selepas visa dikeluarkan. Jika tidak, visa terbatal. Selepas masuk, visa membenarkan jemaah tinggal sehingga 90 hari. Kami menguruskan tarikh permohonan supaya sesuai dengan tarikh berlepas anda.'],
...(new Date()<new Date(2027,3,8)?[['Bilakah tarikh akhir visa umrah musim 1448H?','Mengikut kalendar Kementerian Haji dan Umrah Arab Saudi:'+li(['Visa terakhir dikeluarkan: 9 Mac 2027','Tarikh akhir masuk ke Arab Saudi: 23 Mac 2027','Tarikh akhir keluar dari Arab Saudi: 7 April 2027'])]]:[]),
['Apakah dokumen untuk permohonan visa umrah?','Dokumen yang diperlukan:'+li(['Salinan pasport dengan tempoh sah minimum 6 bulan dan sekurang-kurangnya 5 muka surat kosong','Gambar berwarna 4 cm × 6 cm berlatar belakang putih','Buku suntikan vaksin meningitis','Bukti tempahan hotel yang sah melalui platform Nusuk','Pendaftaran biometrik melalui aplikasi Saudi Visa Bio'])],
['Apakah vaksin yang diperlukan?','Vaksin meningococcal ACYW135 wajib bagi semua jemaah, diambil sekurang-kurangnya 10 hari sebelum tiba. Vaksin influenza sangat digalakkan. Bukti vaksin atau imuniti COVID-19 hanya diperlukan bagi jemaah berumur lebih 65 tahun, wanita hamil dan penghidap penyakit kronik tertentu, mengikut syarat Kementerian Kesihatan Arab Saudi bagi umrah 1447H. Lihat <a href="visa.html#dokumen">senarai penuh</a>.'],
['Apakah aplikasi yang diperlukan?','Nusuk untuk tempahan slot umrah dan permit Raudah, dan Saudi Visa Bio untuk pendaftaran biometrik semasa permohonan visa. Petugas kami membantu jemaah menyediakan kedua-duanya sebelum berlepas.']]],
['pembiayaan','Pembiayaan Maybank','Pembiayaan Maybank Islamic.',['pembiayaan-maybank.html','Lihat halaman pembiayaan'],[
['Siapa yang boleh memohon?','Individu Muslim warganegara Malaysia berumur 21 hingga 55 tahun, yang bekerja tetap dan disahkan majikan. <a href="pembiayaan-maybank.html#kelayakan">Semak syarat Pakej Safa dan Marwa</a>.'],
['Berapakah had pembiayaan?','Pakej Safa sehingga RM200,000. Pakej Marwa sehingga RM50,000 untuk umrah atau RM100,000 untuk haji, atau 20 kali gaji bulanan termasuk elaun tetap, yang mana lebih rendah. Semua tertakluk kepada kelulusan bank.'],
['Adakah KRS agensi yang diluluskan Maybank?','Ya. KRS Travel Sdn Bhd ialah salah satu daripada 14 agensi dalam <a href="https://www.maybank2u.com.my/maybank2u/malaysia/en/personal/loans/personal/hajj-umrah.page" target="_blank" rel="noopener">senarai agensi diluluskan Maybank</a>.'],
['Adakah pertanyaan kepada KRS merupakan permohonan bank?','Tidak. WhatsApp KRS ialah saluran pertanyaan pakej dan sebut harga. Permohonan serta keputusan pembiayaan diuruskan oleh Maybank.'],
['Bagaimana saya mengetahui jumlah ansuran?','Rujuk <a href="pembiayaan-maybank.html#kos">kadar dan contoh ansuran</a>, kemudian semak jadual pembayaran Maybank dan dapatkan pengesahan bank berdasarkan jumlah, tempoh serta pakej pembiayaan anda.']]]];
const DT=[
['uzbekistan','Uzbekistan',[
['Berapa lama tempoh perjalanan?','8 hari 6 malam, dengan penerbangan terus Uzbekistan Airways: HY 554 ke Tashkent dan HY 553 pulang ke Kuala Lumpur.'],
['Bandar mana yang dilawati?','Tashkent (3 malam), Bukhara (2 malam) dan Samarkand (1 malam). Perpindahan antara bandar menggunakan kereta api laju Afrosiyob atau kereta api ekspres.'],
['Adakah hidangan disediakan sepanjang perjalanan?','Ya, pakej ini fullboard: 6 sarapan di hotel, 6 makan tengah hari dan 7 makan malam di hotel atau restoran tempatan.'],
['Berapa peserta minimum untuk berlepas?','Minimum 15 peserta.'],
['Apakah had bagasi?','1 bagasi berdaftar dengan berat maksimum 30 kg.'],
['Adakah insurans perjalanan termasuk?','Tidak, tetapi boleh diuruskan secara berasingan. Tips untuk pemandu dan drebar sudah termasuk.'],
['Apakah polisi pembatalan?','15 hingga 35 hari sebelum berlepas, caj 75% daripada harga pakej. Dalam 14 hari sebelum berlepas atau tidak hadir, caj 100%. Tiada bayaran balik bagi item yang tidak digunakan selepas berlepas.'],
['Apakah dokumen yang diperlukan?',PAS]]],
['yunnan','Yunnan',[
['Dari lapangan terbang mana rombongan berlepas?','Dari Lapangan Terbang Sultan Abdul Aziz Shah, Subang (SZB), bukan KLIA. Ini penerbangan sewa khas Batik Air terus ke Kunming.'],
['Bilakah tarikh keberangkatan?','Tarikh dibuka mengikut jadual penerbangan sewa khas. Hubungi kami untuk tarikh terkini dan tempat kosong.'],
['Bagaimana dengan makanan halal?','Makan tengah hari dan makan malam disediakan di restoran tempatan, dengan perhentian solat setiap hari. Di kawasan Gunung Salji Jade Dragon tiada restoran halal, jadi makanan berbungkus halal disediakan.'],
['Adakah terdapat perhentian solat dan masjid?','Ya. Aturcara termasuk solat di Chuxiong, Masjid Nanmen (Dali), Perkampungan Muslim dan Masjid Shuncheng (Kunming), serta perhentian solat pada Hari 5, 6 dan 7.'],
['Apakah “kedai wajib” dalam aturcara?','Tiga perhentian kedai: Burning Cream Center (Hari 5), Silk Store (Hari 7) dan Astaxanthin Factory (Hari 8). Peserta tidak diwajibkan membeli.'],
['Apakah had bagasi?','Bagasi berdaftar 20 kg seorang dan bagasi tangan 5 kg. Semasa kereta api laju Lijiang ke Kunming, bagasi besar diangkut menggunakan bas.'],
['Adakah aktiviti gunung sesuai untuk warga emas?','Jade Dragon menggunakan kereta kabel, Blue Moon Valley menggunakan buggy dan Tiger Leaping Gorge menggunakan eskalator, jadi jarak berjalan lebih pendek.'],
['Apakah dokumen yang diperlukan?',PAS]]],
['turkiye','Turkiye',[
['Berapa lama tempoh perjalanan?','8 hari 7 malam, dengan penerbangan Qatar Airways dan transit di Doha pergi dan balik.'],
['Bandar mana yang dilawati?','Bolu, Cappadocia (2 malam), Pamukkale, Bursa dan Istanbul (2 malam).'],
['Adakah belon udara panas termasuk dalam pakej?','Tidak. Belon udara panas di Cappadocia dan Pamukkale ialah lawatan pilihan yang boleh ditempah semasa di sana.'],
['Adakah bayaran masuk Hagia Sophia termasuk?','Tidak. Bayaran masuk ialah 25 euro, tetapi kemasukan percuma pada waktu solat.'],
['Bagaimana dengan hidangan halal?','Hidangan disediakan mengikut kod makan setiap hari dalam aturcara.'],
['Berapakah deposit?','RM800 seorang.'],
['Apakah dokumen yang diperlukan?',PAS]]],
['balkan','Balkan',[
['Negara mana yang dilawati?','Empat negara: Turkiye (Istanbul, Edirne), Bulgaria (Sofia), Macedonia Utara (Skopje, Ohrid) dan Greece (Thessaloniki, Kavala).'],
['Berapa lama tempoh perjalanan?','9 hari 7 malam. Rombongan mendarat dan berlepas dari Istanbul, dengan perjalanan darat antara bandar.'],
['Syarikat penerbangan mana yang digunakan?','Tiket kumpulan kelas ekonomi dengan Turkish Airlines, Qatar Airways atau Emirates.'],
['Adakah hidangan disediakan sepanjang perjalanan?','Ya, pakej ini fullboard: 7 sarapan di hotel, 7 makan tengah hari dan 7 makan malam di hotel atau restoran tempatan.'],
['Berapa peserta minimum untuk berlepas?','Minimum 15 peserta.'],
['Apakah lawatan pilihan yang ditawarkan?','Pelayaran bot persendirian di Tasik Ohrid dan di Bosphorus, EUR 30 seorang bagi setiap satu. Harga boleh berubah dan tidak termasuk dalam pakej.'],
['Apakah polisi pembatalan?','Lebih 35 hari sebelum berlepas, caj 10%. 15 hingga 35 hari, caj 75%. Dalam 14 hari atau tidak hadir, caj 100%. Tiada bayaran balik bagi item yang tidak digunakan selepas berlepas.'],
['Apakah dokumen yang diperlukan?',PAS]]],
['south-korea','Korea Selatan',[
['Berapa lama tempoh perjalanan?','6 hari 4 malam: 1 malam di kawasan Incheon dan 3 malam di Seoul. Penerbangan terus Malaysia Airlines, MH38 pergi dan MH39 pulang.'],
['Apakah K-ETA dan siapa yang perlu memohon?','K-ETA ialah kebenaran perjalanan elektronik Korea Selatan. Ia wajib untuk warganegara Malaysia, dengan bayaran RM40 seorang yang tidak termasuk dalam pakej. Pemohon berumur 65 tahun ke atas serta 17 tahun ke bawah dikecualikan. Permohonan mesti diluluskan sebelum tarikh akhir pengeluaran tiket.'],
['Adakah pengalaman memakai Hanbok termasuk?','Ya, di Istana Gyeongbokgung.'],
['Adakah dek balai cerap Namsan Tower termasuk?','Tidak. Lawatan ke Namsan Tower dan Dinding Kunci Cinta termasuk, tetapi dek balai cerap tidak termasuk.'],
['Bagaimana dengan hidangan halal?','Sarapan di hotel ialah sarapan antarabangsa. Makan tengah hari dan makan malam disediakan seperti dalam aturcara, yang turut memasukkan lawatan ke Masjid Antarabangsa Itaewon.'],
['Berapakah deposit dan bila bayaran penuh perlu dijelaskan?','Deposit RM500 seorang dibayar sebaik tempahan disahkan, dan tidak boleh dikembalikan atau dipindahkan. Baki dijelaskan 45 hari sebelum berlepas.'],
['Apakah dokumen yang diperlukan?',PAS+' Kelulusan K-ETA juga diperlukan, kecuali kategori yang dikecualikan.']]],
['pulau-redang','Pulau Redang',[
['Dari jeti mana pakej ini bertolak?','Jeti Merang, Terengganu. Pendaftaran pada 8.00 pagi dan bot berangkat pada 9.30 pagi.'],
['Berapa sesi snorkeling disediakan?','Tiga sesi: satu pada petang Hari 1 dan dua pada Hari 2. Mask dan snorkel tidak termasuk dan boleh disewa pada kadar RM10.'],
['Adakah semua hidangan disediakan?','Ya, pakej ini fullboard: 2 sarapan, 2 makan tengah hari, 2 minum petang, 1 makan malam dan 1 BBQ di kantin Redang Pelangi Resort.'],
['Apakah kadar untuk kanak-kanak?','Kadar kanak-kanak ada dalam <a href="destinasi/pulau-redang.html#harga">jadual harga</a>. Kanak-kanak 1 hingga 3 tahun yang berkongsi katil dengan ibu bapa dikenakan RM100.'],
['Adakah pengangkutan ke Jeti Merang termasuk?','Tidak. Pengangkutan dari stesen bas Kuala Terengganu, lapangan terbang atau jeti Syahbandar ialah RM30 seorang dan boleh diuruskan bersama tempahan.'],
['Apakah caj lain yang perlu dibayar?','Taman Laut RM5 dewasa dan RM2 kanak-kanak, serta bayaran Jeti Merang RM5 seorang.'],
['Adakah harga berbeza pada cuti sekolah?','Ya, tambahan RM25 seorang semalam. Kadar “Cuti” dalam jadual harga juga terpakai pada cuti umum.'],
['Sampai bila harga ini sah?','Harga tertakluk kepada ketersediaan bilik serta jadual bot.']]],
['pulau-perhentian','Pulau Perhentian',[
['Dari jeti mana pakej ini bertolak?','Jeti Kuala Besut, Terengganu. Pendaftaran pada 8.00 pagi dan bot berangkat pada 9.30 pagi.'],
['Adakah peralatan snorkeling disediakan?','Ya. Satu sesi snorkeling berserta peralatan pada petang Hari 1, tanpa caj sewa.'],
['Hidangan apa yang termasuk?','Welcome drink, 2 sarapan, 2 makan tengah hari, 1 makan malam dan 1 BBQ pada malam kedua.'],
['Apakah kadar untuk kanak-kanak?','Kanak-kanak 4 hingga 11 tahun dikenakan 60% daripada harga dewasa.'],
['Apakah beza pakej standard dan pakej keluarga?','Pakej standard menggunakan bilik Deluxe dan Standard untuk seorang, berdua atau bertiga. Pakej keluarga menawarkan bilik suite yang lebih besar untuk dua hingga empat orang.'],
['Apakah caj yang perlu dibayar di jeti?','Taman Laut RM30 dewasa dan RM15 kanak-kanak. Bayaran ini tidak termasuk dalam harga pakej.'],
['Adakah insurans perjalanan termasuk?','Tidak, tetapi boleh diuruskan secara berasingan bersama tempahan.'],
['Sampai bila harga ini sah?','Harga tertakluk kepada ketersediaan bilik serta jadual bot.']]]];
const SM=[...TP.flatMap(t=>t[4].map(([q,a])=>({q,a,t:t[0],l:t[1]}))),...DT.flatMap(d=>d[2].map(([q,a])=>({q,a,t:'pelancongan',d:d[0],l:d[1]})))];
const bil=t=>SM.filter(s=>s.t===t).length,bersih=h=>h.replace(/<[^>]+>/g,' ').toLowerCase();
let tk='umrah',ds='uzbekistan';
$('#tp').innerHTML=TP.map(([i,n])=>`<button type="button" data-t="${i}" class="min-h-11 px-3.5 rounded-[12px] flex items-center justify-between gap-2.5 text-[14.5px] font-medium text-left transition max-lg:border max-lg:border-gold/35 hover:bg-sand aria-pressed:bg-maroon aria-pressed:text-white">${n}<span class="text-[13px] opacity-75">${bil(i)}</span></button>`).join('');
$('#ds').innerHTML=DT.map(([i,n])=>`<button type="button" data-d="${i}" class="min-h-11 px-4 rounded-full border border-gold/45 bg-white/80 text-[14.2px] font-medium transition hover:bg-sand aria-pressed:bg-maroon aria-pressed:text-white aria-pressed:border-maroon">${n}</button>`).join('');
const papar=(L,buka,label)=>{$('#sl').innerHTML=L.map((s,i)=>fq([s.q,(label?`<span class="block text-[13px] font-semibold text-bronze mb-1">${s.l}</span>`:'')+s.a],buka?i:1).replace('<p class="px-5','<div class="px-5 leading-[1.7]').replace(/<\/p><\/details>$/,'</div></details>')).join('');paint($('#sl'))};
const topik=()=>{const t=TP.find(x=>x[0]===tk),d=DT.find(x=>x[0]===ds),p=tk==='pelancongan',L=SM.filter(s=>s.t===tk&&(!p||s.d===ds));
 $$('#tp button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tk));$$('#ds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===ds));
 $('#ds').style.display=p?'':'none';$('#tj').textContent=p?`Pakej ${d[1]}.`:t[2];$('#kira').textContent=L.length+' soalan';
 const a=$('#pg'),u=p?[`destinasi/${ds}.html`,`Lihat pakej ${d[1]}`]:t[3];a.style.display='';a.href=u[0];a.textContent=u[1];if(u[0].startsWith('http')){a.target='_blank';a.rel='noopener'}else{a.removeAttribute('target');a.removeAttribute('rel')}
 $('#tiada').hidden=true;papar(L,true)};
const cari=()=>{const v=$('#q').value.trim().toLowerCase(),w=v.split(/\s+/).filter(Boolean);if(v.length<2)return topik();
 const L=SM.filter(s=>{const x=bersih(s.q+' '+s.a+' '+s.l);return w.every(k=>x.includes(k))}).sort((a,b)=>w.every(k=>bersih(b.q).includes(k))-w.every(k=>bersih(a.q).includes(k)));
 $$('#tp button').forEach(b=>b.setAttribute('aria-pressed',false));$('#ds').style.display='none';$('#pg').style.display='none';
 $('#tj').textContent='Hasil carian.';$('#kira').textContent=`${L.length} jawapan untuk “${$('#q').value.trim()}”`;$('#tiada').hidden=!!L.length;papar(L,true,true)};
const naik=()=>{const e=innerWidth<1024?$('#tj'):$('#soalan');if(innerWidth<1024||e.getBoundingClientRect().top<0)e.scrollIntoView()};
$('#tp').onclick=e=>{const b=e.target.closest('button');if(b){tk=b.dataset.t;$('#q').value='';topik();history.replaceState(null,'','#'+tk);naik()}};
$('#ds').onclick=e=>{const b=e.target.closest('button');if(b){ds=b.dataset.d;topik();history.replaceState(null,'','#'+ds)}};
$('#q').oninput=cari;$('#cari').onsubmit=e=>{e.preventDefault();cari();$('#soalan').scrollIntoView()};
$('#un').innerHTML=[['book-open','Umrah dan pertanyaan am','010-279 0458','60102790458','Salam KRS Travel, saya ada pertanyaan tentang umrah.'],['shield-check','Haji','014-505 6295','60145056295','Salam, saya ingin bertanya tentang Pakej Haji PJH 1448H.'],['compass','Pelancongan','017-777 5401','60177775401','Salam KRS Travel, saya ingin bertanya tentang pakej pelancongan.'],['plane','Tiket penerbangan','019-290 3867','60192903867','Salam KRS Travel, saya ingin bertanya tentang tiket penerbangan.']].map(([i,n,t,w,m])=>`<li class="card !bg-white/90 !rounded-[20px] p-6 flex flex-col items-start"><span class="ibox">${ic(i)}</span><h3 class="text-[17.5px] mt-4 mb-4">${n}</h3><a class="btn btn-sm btn-wa mt-auto" data-wa="${m}" data-no="${w}">${ic('wa')}${t}</a></li>`).join('');
const ikut=()=>{const h=location.hash.slice(1);if(TP.some(t=>t[0]===h)){tk=h;topik();return 1}if(DT.some(d=>d[0]===h)){tk='pelancongan';ds=h;topik();return 1}};
{{js:Menu}}
$$('#nav a[href="#jadual"]').forEach(a=>a.href='index.html#jadual-'+(a.dataset.kind||a.dataset.mon));
paint();
if(ikut())$('#soalan').scrollIntoView();else{topik();if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView()}
addEventListener('hashchange',ikut);
