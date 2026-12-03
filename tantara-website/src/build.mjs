// Static site generator: node src/build.mjs [--preview]
import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from '../content/content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const preview = process.argv.includes('--preview');
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');
const LANGS = ['en', 'pt'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---- routing ---------------------------------------------------------
const pagePath = (lang, p) => (lang === 'en' ? p : '/pt' + p);
const depthOf = (lang, p) => pagePath(lang, p).split('/').filter(Boolean).length;

function makeCtx(lang, here) {
  const t = (x) => (x && typeof x === 'object' && lang in x ? x[lang] : x);
  const up = '../'.repeat(depthOf(lang, here));
  const href = (p, l = lang) => {
    const target = pagePath(l, p);
    if (preview) return (up + target.replace(/^\//, '') + 'index.html').replace(/^index\.html$/, 'index.html');
    return target;
  };
  const asset = (p) => (preview ? up + p.replace(/^\//, '') : p);
  return { lang, t, href, asset, here };
}

// ---- partials --------------------------------------------------------
const chev = '<svg class="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const link = (c, p, label) => `<a class="more" href="${esc(c.href(p))}">${esc(label)}${chev}</a>`;
const picture = (c, key, cls = '', eager = false) => {
  const im = C.img[key];
  return `<img class="${cls}" src="${esc(c.asset('/img/' + im.f))}" alt="${esc(c.t(im.alt))}" ${eager ? '' : 'loading="lazy"'} decoding="async">`;
};

function header(c) {
  const other = c.lang === 'en' ? 'pt' : 'en';
  return `<a class="skip" href="#main">${esc(c.t(C.ui.skip))}</a>
<header class="nav" id="nav"><div class="nav-in">
<a class="brand" href="${esc(c.href('/'))}" aria-label="${esc(C.site.name)}">Tantara</a>
<nav class="links" id="links" aria-label="Main">
${C.nav.map((n) => `<a href="${esc(c.href(n.path))}"${c.here.startsWith(n.path) ? ' aria-current="page"' : ''}>${esc(c.t(n.label))}</a>`).join('')}
<a class="lang" href="${esc(c.href(c.here, other))}" hreflang="${other}" lang="${other}">${other.toUpperCase()}</a>
</nav>
<button class="burger" id="burger" aria-expanded="false" aria-controls="links" aria-label="${esc(c.t(C.ui.menu))}"><span></span><span></span></button>
</div></header>`;
}

function footer(c) {
  return `<footer class="foot"><div class="wrap">
<p class="foot-aud">${esc(c.t(C.contact.audience))}</p>
<div class="foot-cols">
<div><strong>Tantara Development Insights</strong><br>${esc(c.t(C.site.hq))}<br>${esc(c.t(C.site.languages))}</div>
<div>${C.nav.map((n) => `<a href="${esc(c.href(n.path))}">${esc(c.t(n.label))}</a>`).join('<br>')}<br><a href="${esc(c.href('/privacy/'))}">${esc(c.t(C.privacy.t))}</a></div>
</div>
<p class="foot-credit">${esc(c.t(C.ui.eyebrow.photos))} ${esc(C.credits)}</p>
<p class="foot-legal">© Tantara Development Insights · ${esc(c.t(C.ui.legal))}</p>
</div></footer>`;
}

function layout(c, { title, desc, body, noindex = false }) {
  const fullTitle = c.here === '/' ? `${C.site.name}: ${c.t(C.site.tagline)}` : `${title} | Tantara`;
  const canon = SITE_URL ? SITE_URL + pagePath(c.lang, c.here) : '';
  const alt = SITE_URL
    ? LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL + pagePath(l, c.here)}">`).join('\n') +
      `\n<link rel="alternate" hreflang="x-default" href="${SITE_URL + pagePath('en', c.here)}">`
    : '';
  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${canon ? `<link rel="canonical" href="${canon}">` : ''}
${alt}
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${esc(c.asset('/css/style.css'))}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
${header(c)}
<main id="main">
${body}
</main>
${footer(c)}
<script src="${esc(c.asset('/js/main.js'))}" defer></script>
</body>
</html>`;
}

const hero = (c, { img, eyebrow, h1, sub, ctas = '', tall = true }) => `<section class="hero${tall ? ' tall' : ''}">
${picture(c, img, 'hero-img', true)}<div class="shade"></div>
<div class="hero-in">${eyebrow ? `<p class="eyebrow-l">${esc(eyebrow)}</p>` : ''}<h1>${esc(h1)}</h1><p class="lead-l">${esc(sub)}</p>${ctas}</div></section>`;

const pageHead = (c, { eyebrow, h1, lead }) => `<section class="band"><div class="wrap center rv">
<p class="eyebrow">${esc(eyebrow)}</p><h1 class="h-xl">${esc(h1)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</div></section>`;

const subnav = (c, title, links) => `<div class="sub"><div class="sub-in"><strong>${esc(title)}</strong><div>${links
  .map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}</div></div></div>`;

const cta = (c) => `<section class="band dark cta"><div class="wrap center rv">
<h2 class="h-xl">${esc(c.t(C.about.closing).split('. ')[0] + '.')}</h2>
<p class="lead">${esc(c.t(C.about.closing).split('. ').slice(1).join('. '))}</p>
<p><a class="pill" href="${esc(c.href('/contact/'))}">${esc(c.t(C.ui.start))}</a></p></div></section>`;

// ---- sections --------------------------------------------------------
const sRealities = (c) => `<section class="band grey"><div class="wrap">
<p class="eyebrow center">${esc(c.t(C.ui.eyebrow.case))}</p><h2 class="h-l center rv">${esc(c.t(C.ui.h.case))}</h2>
<div class="grid2">${C.realities.map((r) => `<article class="tile white rv"><h3>${esc(c.t(r.t))}</h3><p>${esc(c.t(r.d))}</p></article>`).join('')}</div></div></section>`;

const sServices = (c) => `<section class="band"><div class="wrap">
<p class="eyebrow center">${esc(c.t(C.ui.eyebrow.what))}</p><h2 class="h-l center rv">${esc(c.t(C.ui.h.services))}</h2>
<div class="grid3">${C.services.map((s, i) => `<a class="card rv" href="${esc(c.href('/services/' + s.slug + '/'))}">
${picture(c, s.img, 'card-img')}<div class="card-b"><span class="num">0${i + 1}</span><h3>${esc(c.t(s.t))}</h3><p>${esc(c.t(s.lead))}</p><span class="more">${esc(c.t(C.ui.learn))}${chev}</span></div></a>`).join('')}</div></div></section>`;

const sRegions = (c, dark = true) => `<section class="band ${dark ? 'black' : ''}"><div class="wrap">
<p class="eyebrow center">${esc(c.t(C.ui.eyebrow.where))}</p><h2 class="h-l center rv">${esc(c.t(C.ui.h.regions))}</h2>
<p class="lead center rv">${esc(c.t(C.regions.io.lead))}</p></div>
<div class="gallery" data-gallery><div class="track">${C.regions.io.sub.map((r) => `<a class="rtile rv" href="${esc(c.href('/regions/indian-ocean/'))}#${r.slug}">
${picture(c, r.img, 'r-img')}<div class="shade"></div><div class="r-b"><p>${esc(c.t(r.c))}</p><h3>${esc(c.t(r.t))}</h3><span class="more">${esc(c.t(C.ui.learn))}${chev}</span></div></a>`).join('')}</div></div></section>`;

const sVision = (c) => `<section class="hero vision">${picture(c, 'seychelles', 'hero-img')}<div class="shade"></div>
<div class="hero-in rv"><p class="eyebrow-l">${esc(c.t(C.ui.eyebrow.vision))}</p><h2 class="h-l">${esc(c.t(C.about.vision))}</h2><p class="lead-l">${esc(c.t(C.about.mission))}</p></div></section>`;

const sValues = (c) => `<section class="band"><div class="wrap">
<p class="eyebrow center">${esc(c.t(C.ui.eyebrow.values))}</p><h2 class="h-l center rv">${esc(c.t(C.ui.h.values))}</h2>
<div class="grid3">${C.values.map((v, i) => `<article class="tile rv"><span class="num">0${i + 1}</span><h3>${esc(c.t(v.t))}</h3><p>${esc(c.t(v.d))}</p></article>`).join('')}
<article class="tile ink rv"><span class="num">${esc(c.t(C.ui.eyebrow.cross))}</span><h3>${esc(c.t(C.crosscut[0].t))}</h3><p>${esc(c.t(C.crosscut[1].t))} · ${esc(c.t(C.crosscut[2].t))}</p></article></div></div></section>`;

const sProducts = (c) => `<section class="band grey"><div class="wrap">
<p class="eyebrow center">${esc(c.t(C.ui.eyebrow.products))}</p><h2 class="h-l center rv">${esc(c.t(C.ui.h.products))}</h2>
<div class="grid3">${C.products.map((p) => `<a class="tile white rv" href="${esc(c.href('/products/' + p.slug + '/'))}"><h3>${esc(c.t(p.t))}</h3><p>${esc(c.t(p.d))}</p><span class="more">${esc(c.t(C.ui.learn))}${chev}</span></a>`).join('')}</div>
<div class="flow rv"><p class="eyebrow-l">${esc(c.t(C.ui.eyebrow.flow))}</p><ol>${C.process.map((s) => `<li>${esc(c.t(s))}</li>`).join('')}</ol></div>
</div></section>`;

const sQuestions = (c) => `<section class="band"><div class="wrap">
<p class="eyebrow center">${esc(c.t(C.ui.eyebrow.questions))}</p><h2 class="h-l center rv">${esc(c.t(C.ui.h.questions))}</h2>
<div class="grid3 qs">${C.questions.map((q) => `<article class="q rv"><p class="q-c">${esc(c.t(q.c))}</p><h3>${esc(c.t(q.t))}</h3><p>${esc(c.t(q.d))}</p></article>`).join('')}</div></div></section>`;

const sWhy = (c) => `<section class="band grey"><div class="wrap">
<p class="eyebrow center">${esc(c.t(C.ui.eyebrow.whyp))}</p><h2 class="h-l center rv">${esc(c.t(C.ui.h.why))}</h2>
<div class="grid4">${C.why.map((w) => `<article class="tile white rv"><h3>${esc(c.t(w.t))}</h3><p>${esc(c.t(w.d))}</p></article>`).join('')}</div></div></section>`;

// ---- pages -----------------------------------------------------------
const pages = [];
const add = (path, fn) => pages.push({ path, fn });

add('/', (c) => ({
  title: c.t(C.site.tagline), desc: c.t(C.site.sub),
  body: hero(c, { img: 'hero', eyebrow: C.site.name, h1: c.t(C.site.tagline), sub: c.t(C.site.sub),
    ctas: `<p class="ctas"><a class="pill" href="${esc(c.href('/services/'))}">${esc(c.t(C.ui.explore))}</a><a class="pill ghost" href="${esc(c.href('/about/'))}">${esc(c.t(C.ui.why))}</a></p>` }) +
    `<section class="band"><div class="wrap center rv"><p class="eyebrow">${esc(c.t(C.ui.eyebrow.who))}</p><h2 class="h-xl">${esc(c.t(C.about.statement))}</h2><p class="lead">${esc(c.t(C.about.who))}</p></div></section>` +
    sRealities(c) + sServices(c) + sRegions(c) + sVision(c) + sValues(c) + sProducts(c) + sQuestions(c) + sWhy(c) + cta(c),
}));

add('/about/', (c) => ({
  title: c.t(C.nav[3].label), desc: c.t(C.about.statement),
  body: pageHead(c, { eyebrow: c.t(C.ui.eyebrow.who), h1: c.t(C.about.statement), lead: c.t(C.about.who) }) + sRealities(c) + sVision(c) + sValues(c) +
    `<section class="band"><div class="wrap"><p class="eyebrow center">${esc(c.t(C.ui.eyebrow.cross))}</p><div class="grid3">${C.crosscut.map((x) => `<article class="tile rv"><h3>${esc(c.t(x.t))}</h3><p>${esc(c.t(x.d))}</p></article>`).join('')}</div></div></section>` + sWhy(c) + cta(c),
}));

add('/services/', (c) => ({
  title: c.t(C.nav[0].label), desc: c.t(C.ui.h.services),
  body: pageHead(c, { eyebrow: c.t(C.ui.eyebrow.what), h1: c.t(C.ui.h.services) }) +
    subnav(c, c.t(C.nav[0].label), C.services.map((s) => ({ href: c.href('/services/' + s.slug + '/'), label: c.t(s.s) }))) + sServices(c) + sProducts(c) + cta(c),
}));
for (const s of C.services) add(`/services/${s.slug}/`, (c) => ({
  title: c.t(s.t), desc: c.t(s.lead),
  body: hero(c, { img: s.img, eyebrow: c.t(C.ui.eyebrow.what), h1: c.t(s.t), sub: c.t(s.lead), tall: false }) +
    `<section class="band"><div class="wrap narrow"><p class="lead rv">${esc(c.t(s.body))}</p>
<h2 class="h-m rv">${esc(c.t(C.ui.core))}</h2><ul class="ticks rv">${s.items.map((i) => `<li>${esc(c.t(i))}</li>`).join('')}</ul></div></section>` +
    `<section class="band grey"><div class="wrap"><p class="eyebrow center">${esc(c.t(C.ui.eyebrow.products))}</p><div class="grid3">${C.products.filter((p) => p.svc === s.slug).map((p) => `<a class="tile white rv" href="${esc(c.href('/products/' + p.slug + '/'))}"><h3>${esc(c.t(p.t))}</h3><p>${esc(c.t(p.d))}</p><span class="more">${esc(c.t(C.ui.learn))}${chev}</span></a>`).join('') || ''}</div></div></section>` + cta(c),
}));

add('/regions/', (c) => ({
  title: c.t(C.nav[1].label), desc: c.t(C.regions.io.lead),
  body: pageHead(c, { eyebrow: c.t(C.ui.eyebrow.where), h1: c.t(C.ui.h.regions), lead: c.t(C.regions.io.lead) }) +
    subnav(c, c.t(C.nav[1].label), [{ href: c.href('/regions/indian-ocean/'), label: c.t(C.regions.io.name) }, { href: c.href('/regions/central-asia/'), label: c.t(C.regions.ca.name) }]) +
    sRegions(c, false) + `<section class="band grey"><div class="wrap center rv"><h2 class="h-l">${esc(c.t(C.regions.ca.name))}</h2><p class="lead">${esc(c.t(C.regions.ca.lead))}</p></div></section>` + sQuestions(c) + cta(c),
}));
add('/regions/indian-ocean/', (c) => ({
  title: c.t(C.regions.io.name), desc: c.t(C.regions.io.lead),
  body: hero(c, { img: 'hero', eyebrow: c.t(C.ui.eyebrow.where), h1: c.t(C.regions.io.name), sub: c.t(C.regions.io.lead), tall: false }) +
    C.regions.io.sub.map((r, i) => `<section class="band split ${i % 2 ? 'grey' : ''}" id="${r.slug}"><div class="wrap two ${i % 2 ? 'flip' : ''}"><div class="rv">${picture(c, r.img, 'rounded')}</div><div class="rv"><p class="eyebrow">${esc(c.t(r.c))}</p><h2 class="h-l">${esc(c.t(r.t))}</h2><p class="lead">${esc(c.t(r.d))}</p></div></div></section>`).join('') +
    sQuestions(c) + cta(c),
}));
add('/regions/central-asia/', (c) => ({
  title: c.t(C.regions.ca.name), desc: c.t(C.regions.ca.lead),
  body: pageHead(c, { eyebrow: c.t(C.ui.eyebrow.where), h1: c.t(C.regions.ca.name), lead: c.t(C.regions.ca.lead) }) + cta(c),
}));

add('/products/', (c) => ({
  title: c.t(C.nav[2].label), desc: c.t(C.ui.h.products),
  body: pageHead(c, { eyebrow: c.t(C.ui.eyebrow.products), h1: c.t(C.ui.h.products) }) + sProducts(c) + cta(c),
}));
for (const p of C.products) add(`/products/${p.slug}/`, (c) => {
  const s = C.services.find((x) => x.slug === p.svc);
  return {
    title: c.t(p.t), desc: c.t(p.d),
    body: pageHead(c, { eyebrow: c.t(C.ui.eyebrow.products), h1: c.t(p.t), lead: c.t(p.d) }) +
      `<section class="band grey"><div class="wrap narrow center rv"><p class="eyebrow">${esc(c.t(C.ui.related))}</p><h2 class="h-m">${esc(c.t(s.t))}</h2><p>${link(c, '/services/' + s.slug + '/', c.t(C.ui.learn))}</p><p>${link(c, '/products/', c.t(C.ui.all))}</p></div></section>` + cta(c),
  };
});

const field = (c, id, label, type = 'text', req = true) => `<div class="field"><label for="${id}">${esc(c.t(label))}</label><input id="${id}" name="${id}" type="${type}"${req ? ' required' : ''} autocomplete="${id === 'email' ? 'email' : id === 'name' ? 'name' : 'organization'}"><p class="err" data-err="${id}" hidden></p></div>`;
add('/contact/', (c) => {
  const f = C.contact.form;
  return {
    title: c.t(C.nav[4].label), desc: c.t(C.contact.lead),
    body: pageHead(c, { eyebrow: c.t(C.ui.eyebrow.who), h1: c.t(C.contact.lead), lead: c.t(C.site.hq) }) +
      `<section class="band grey"><div class="wrap narrow"><form class="form rv" method="post" action="/api/enquiry" novalidate data-form data-msg-required="${esc(c.t(f.required))}" data-msg-email="${esc(c.t(f.badEmail))}" data-ok="${esc(c.t(f.ok))}" data-fail="${esc(c.t(f.fail))}">
${field(c, 'name', f.name)}${field(c, 'email', f.email, 'email')}${field(c, 'org', f.org, 'text', false)}
<div class="field"><label for="message">${esc(c.t(f.msg))}</label><textarea id="message" name="message" rows="6" required></textarea><p class="err" data-err="message" hidden></p></div>
<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
<input type="hidden" name="lang" value="${c.lang}">
<button class="pill" type="submit">${esc(c.t(f.send))}</button><p class="status" role="status" data-status></p>
</form><p class="note">${esc(c.t(C.contact.note))}</p></div></section>`,
  };
});
add('/privacy/', (c) => ({
  title: c.t(C.privacy.t), desc: c.t(C.privacy.body),
  body: pageHead(c, { eyebrow: 'Tantara', h1: c.t(C.privacy.t), lead: c.t(C.privacy.body) }),
}));
add('/insights/', (c) => ({
  title: 'Insights', desc: 'Insights', noindex: true,
  body: pageHead(c, { eyebrow: 'Tantara', h1: 'Insights', lead: '' }),
}));

// ---- write -----------------------------------------------------------
rmSync(dist, { recursive: true, force: true });
const urls = [];
for (const lang of LANGS) {
  for (const p of pages) {
    const c = makeCtx(lang, p.path);
    const out = p.fn(c);
    const html = layout(c, out);
    const file = join(dist, pagePath(lang, p.path), 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    if (!out.noindex) urls.push(pagePath(lang, p.path));
  }
}
if (existsSync(join(root, 'public'))) cpSync(join(root, 'public'), dist, { recursive: true });

if (SITE_URL) {
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
}
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ''}`);
console.log(`Built ${pages.length * LANGS.length} pages → dist/${preview ? ' (preview links)' : ''}`);
