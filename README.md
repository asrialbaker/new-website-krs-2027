# New Website KRS 2027

New KRS Travel website. Each page is one file with its styles, fonts and images built in: `index.html` (homepage), `tentang-kami.html` (about us), `umrah.html` (umrah packages; dates come from `J` in `src/template.html`, hotel options and room prices from `src/umrah-data.js`), `umrah/` (one detail page for each umrah package, made from `src/umrah-pakej.html`, `src/umrah-pakej.js` and `src/umrah-pakej.json`), `haji.html` (haji packages), `visa.html` (visa services), `ticketing.html` (flights and hotels), `ejen.html` (agent directory), `pelancongan.html` (travel packages), `testimoni.html` (testimonials; the video list is in `src/testimoni.json`), `legal/` (privacy policy, terms and disclaimer; the text is in `src/legal.json`), `404.html` (shown for any address that does not exist), `galeri.html` (gallery; albums are in `src/galeri.json`, photos in `galeri/aset/`), `pembiayaan-maybank.html` (Maybank financing), `soalan-lazim.html` (FAQ, questions are in `src/soalan-lazim.js`), `destinasi/` (one page for each destination, made from `src/destinasi.html` and `src/destinasi.json`), `ejen/` (one profile page per agent, generated from `src/profil-ejen.html` and `src/agents.json`) and `hubungi-kami.html` (contact). Keep them in the same folder.

Live preview: https://asrialbaker.github.io/new-website-krs-2027/

## Editing

Edit `src/template.html` (text, prices, dates, layout), then rebuild. Inner pages, such as `src/tentang-kami.html` with `src/tentang-kami.js`, reuse the header, footer and styles from `template.html`. Do not edit the finished pages directly, because a rebuild overwrites them.

You need Python 3 with Pillow, Node.js, and a copy of the `webkrs` repository, where the photos come from, next to this folder.

```sh
cd src
npm install
npm run build
```

If `webkrs` is somewhere else: `WEBKRS=/path/to/webkrs npm run build`

## MOTAC serial number

The current approval is **IU00631**. Do not use IU00437. The Jejak Kasih Haji slide and the Ramadhan slide and poster in `webkrs` still have the old number printed in the artwork; the page covers it with an IU00631 label.

## Confirm before launch

- Umrah 1449H: confirm that Umrah Bersama and New Season both run on all 17 listed dates.
