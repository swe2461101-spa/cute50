# Ногоо тариалангийн талбайн түүх (SPA)

Номын бүтцээр хийсэн Single Page Application: Bulma + Sass + Vanilla JavaScript, hash router, services/data layer, component architecture, i18n (МН/EN).

## Ажиллуулах
1. `npm install`
2. `npm run build`  (эсвэл хөгжүүлэх үед `npm run sass`) — `src/scss` → `src/css/main.css`
3. `src/` хавтсыг сервер дээр нээнэ. ES module ашигласан тул `index.html`-ийг шууд (file://) нээж болохгүй:
   - VS Code **Live Server** өргөтгөлөөр `src/index.html`-ийг нээх, эсвэл
   - `npx serve src`

## GitHub Pages
`npm run docs` (src → docs хуулна), дараа нь `git add -A`, `git commit -m "..."`, `git push origin master`.

## Бүтэц
```
src/
  index.html
  data/seed.json            анхны жишээ өгөгдөл
  scss/                     main.scss + components/ + layouts/
  js/
    app.js  router.js  routes.js  config.js
    pages/        overview, fields, map, log, report, notFound
    layouts/      pageLayout.js, splitPageLayout.js
    layouts/      pageLayout.js
    components/   navbar, footer, modal, tables, forms, filters, summaryCards
    fn/           format, stats, fieldEvents, logEvents
    services/     farmService.js  (localStorage + seed.json)
    i18n/         translations.js, i18n.js
```

## Тойм хуудасны аймгийн зураг (номын 2.10)
- `src/img/map.svg` — номын Монгол улсын аймгийн SVG зураг. `components/map.js` ачаалж, талбайтай аймгийг тодруулан pin харуулна.
- Аймаг дээр дарахад `components/infoModal.js` цонхоор тухайн аймгийн талбайнуудыг (хэмжээ, бүртгэлийн тоо, сүүлийн ажил) харуулна.
- Танилцуулга текст: `data/txt.json` → `services/txtService.js` → `components/overviewText.js` (МН/EN).
- Талбайн form-д "Аймаг" сонгоно.

## Газрын зураг (Leaflet, #/map)
- Leaflet + OpenStreetMap (`src/js/leaflet.js`, `src/css/leaflet.css`). Зураг ачаалахад интернет холболт хэрэгтэй.
- Талбай нэмэх/засах цонхонд газрын зураг дээр дарж байршил (lat, lng) сонгоно.
- "Газрын зураг" хуудас бүх талбайг marker-аар харуулж, дээр нь дарахад дэлгэрэнгүй гарна.

## Тэмдэглэл
- Өгөгдөл хөтөч дээрх localStorage-д хадгалагдана. "Тайлан" хуудаснаас CSV татах, жишээ өгөгдөл сэргээх боломжтой.
- API руу шилжих бол зөвхөн `services/farmService.js`-ийг өөрчилнө.
