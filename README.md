# New Website KRS 2027

New homepage for KRS Travel. `index.html` is the finished page: one file with its styles, fonts and images built in. Open it in a browser or upload it to any web host.

## Editing

Edit `src/template.html` (text, prices, dates, layout) or `src/agents.json` (agent list), then rebuild. Do not edit `index.html` directly, because a rebuild overwrites it.

You need Python 3 with Pillow, Node.js, and a copy of the `webkrs` repository, where the photos come from, next to this folder.

```sh
cd src
npm install
npm run build
```

If `webkrs` is somewhere else: `WEBKRS=/path/to/webkrs npm run build`

## Confirm before launch

- MOTAC serial number: some banners print IU00437, while the current site says IU00631. The page covers the old number with an IU00631 label.
- Umrah 1449H: confirm that Umrah Bersama and New Season both run on all 17 listed dates.
