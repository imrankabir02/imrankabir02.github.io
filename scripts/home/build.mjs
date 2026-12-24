// Writes out/index.html, the home page, after `next build` has exported the other pages.
// The words come from src/data/portfolio.ts, the markup from home/index.html, the assets from public/home/.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { layers, village, pole, crow } from './scene.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..'), out = path.join(root, 'out');
const require = createRequire(process.env.TS_PATH || import.meta.url);
const ts = require('typescript');
const src = fs.readFileSync(path.join(root, 'src/data/portfolio.ts'), 'utf8');
const mod = { exports: {} };
new Function('exports', 'module', ts.transpileModule(src, { compilerOptions: { module: 'commonjs' } }).outputText)(mod.exports, mod);
const D = mod.exports, me = D.MY_DETAILS;
const SITE = 'https://imrankabir02.github.io';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const bn = s => esc(s).replace(/([\u0980-\u09FF]+(?:\s[\u0980-\u09FF]+)*)/g, '<span lang="bn">$1</span>');
const slug = t => 'p-' + t.split(' — ')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const split = t => t.split(' — ');
const abs = l => l.startsWith('/') ? l.replace(/\/?$/, '/') : l;
const tech = l => `<ul class="tech">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const links = p => {
  const l = [];
  if (p.appLink) l.push(`<a class="btn" href="${esc(abs(p.appLink))}">${esc(p.appLinkLabel || 'Live site')}</a>`);
  if (p.repoLink) l.push(`<a class="btn" href="${esc(p.repoLink)}">Source on GitHub</a>`);
  return l.length ? `<p class="links">${l.join('')}</p>` : '';
};
const detail = p => `<div class="d"><div><p>${bn(p.description)}</p>${links(p)}${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}</div><div>${p.highlights ? `<ul class="hl">${p.highlights.map(h => `<li>${bn(h)}</li>`).join('')}</ul>` : ''}${tech(p.technologies)}</div></div>`;
const state = p => esc(p.org ? p.org.split(' · ').pop() + ', ' + p.status.toLowerCase() : p.status);
const appDetail = p => `<div class="d"><div><p>${bn(p.description)}</p>${links(p)}${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}</div><div><details class="more" open><summary>How it is built</summary><ul class="hl">${p.highlights.map(h => `<li>${bn(h)}</li>`).join('')}</ul></details>${tech(p.technologies)}</div></div>`;
const row = p => {
  const [n, sub] = split(p.title);
  return `<details class="proj" id="${slug(p.title)}"><summary><i class="lever" aria-hidden="true"></i><span class="t"><b>${esc(n)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</span><span class="o">${bn(p.outcome)}</span><span class="s">${state(p)}</span></summary>${detail(p)}</details>`;
};
// The projects of an area that have no scene of their own. No heading and no section when none is left.
const rows = (id, one, many, skip) => {
  const l = D.projectsIn(id).filter(p => !skip.includes(slug(p.title)));
  return l.length ? `<section class="f white">\n  <div class="wire" aria-hidden="true"><div class="run"><i class="head"></i></div></div>\n  <div class="in"><h3 class="rest-h">${l.length > 1 ? many : one}</h3><div class="projs">${l.map(row).join('')}</div></div>\n</section>` : '';
};
const cat = id => D.CATEGORIES.find(c => c.id === id);
const get = s => D.VISIBLE_PROJECTS.find(p => slug(p.title) === s);
const M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const when = s => { const [m, y] = s.trim().split(' '); return y ? +y + M.indexOf(m) / 12 : m === 'Present' ? 2027 : +m; };
const T0 = 2014, T1 = 2027;
const span = y => { const [a, b] = y.split(' - '); let e = when(b); if (/[a-z]/i.test(b) && b.trim() !== 'Present') e += 1 / 12; return [((when(a) - T0) / (T1 - T0) * 100).toFixed(2), ((e - when(a)) / (T1 - T0) * 100).toFixed(2)]; };
const exp = [...D.EXPERIENCES].sort((a, b) => when(b.year.split(' - ')[1]) - when(a.year.split(' - ')[1]));
const years = y => y.replace(' - ', ' to ').replace('Present', 'now');
const job = e => { const [l, w] = span(e.year); return `<li class="job${e.year.includes('Present') ? ' now' : ''}"><div class="bar" aria-hidden="true"><i style="left:${l}%;width:${w}%"></i></div><h3>${esc(e.role)}, ${esc(e.company)}</h3><p class="yr">${esc(years(e.year))}</p><p>${esc(e.description)}</p>${tech(e.technologies)}</li>`; };
const brief = e => { const [a, b] = e.year.split(' - '), y = s => s.trim().split(' ').pop(); return `<li><b>${b === 'Present' ? 'Now' : y(a) === y(b) ? y(b) : y(a)}</b><span><strong>${esc(e.role)}, ${esc(e.company)}</strong>${esc(e.brief)}</span></li>`; };
const cvBtn = me.cv ? `<a class="btn" href="${esc(me.cv)}">Download CV</a>` : '';
if (me.cv && !fs.existsSync(path.join(root, 'public', me.cv))) throw new Error('no CV at public' + me.cv);
const edu = e => { const [l, w] = span(e.year); return `<li class="job edu"><div class="bar" aria-hidden="true"><i style="left:${l}%;width:${w}%"></i></div><h3>${esc(e.title)}</h3><p class="yr">${esc(years(e.year))}</p><p>${esc(e.name)}, ${esc(e.location)}</p></li>`; };
const WORDS = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'];
const about = D.ABOUT_TEXT.split('\n\n');
const title = `${me.name} — ${me.title}`;
const DESC = 'Backend engineer in Django, FastAPI and Laravel who also ships native Android apps in Kotlin, Flutter apps and full-stack TypeScript products. Work grouped by backend, Android, frontend and data.';
const person = { '@context': 'https://schema.org', '@type': 'Person', name: me.name, jobTitle: me.title, email: `mailto:${me.email}`, url: SITE, sameAs: [me.github, me.linkedin], worksFor: { '@type': 'Organization', name: me.companyFull }, address: { '@type': 'PostalAddress', addressLocality: me.address }, knowsAbout: ['Django', 'FastAPI', 'Laravel', 'TypeScript', 'Kotlin', 'Android', 'Flutter', 'React', 'PostgreSQL', 'PostGIS', 'Celery', 'Docker'] };
const head = [
  ...[['description', DESC], ['author', me.name], ['robots', 'index, follow'], ['twitter:card', 'summary_large_image'], ['twitter:title', title], ['twitter:description', DESC], ['twitter:image', SITE + '/og.png']].map(([k, v]) => `<meta name="${k}" content="${esc(v)}">`),
  ...[['og:type', 'profile'], ['og:url', SITE + '/'], ['og:site_name', me.name], ['og:title', title], ['og:description', DESC], ['og:locale', 'en_US'], ['og:image', SITE + '/og.png'], ['og:image:width', 1200], ['og:image:height', 630], ['og:image:alt', title]].map(([k, v]) => `<meta property="${k}" content="${esc(v)}">`),
  `<link rel="canonical" href="${SITE}/">`, '<link rel="icon" href="/favicon.ico">',
  `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
].join('\n');
const v = createHash('sha1').update(['style.css', 'app.js', 'chess.js'].map(f => fs.readFileSync(path.join(root, 'public/home', f))).join('')).digest('hex').slice(0, 8);
const V = { title: esc(title), head, v,
  name: esc(me.name), headline: esc(me.headline), email: me.email, github: me.github, linkedin: me.linkedin, cvBtn, briefs: exp.map(brief).join(''), address: esc(me.address), avail: esc(me.availability), alt: esc(me.photoAlt),
  now: `${esc(me.role)} ${esc(me.company)}`, companyLink: me.companyLink,
  far: layers.far, mid: layers.mid, near: layers.near, sky: layers.sky, village, pole, crow,
  count: WORDS[D.VISIBLE_PROJECTS.length] || D.VISIBLE_PROJECTS.length,
  // Areas only: every project is named once, in its own block or row further down.
  index: D.CATEGORIES.map(c => { const n = D.projectsIn(c.id).length; return `<div class="col"><i class="drop" aria-hidden="true"></i><h3><a href="#${c.id}">${esc(c.name)}</a></h3><p class="n">${n} projects</p><p>${c.stack.slice(0, 5).map(esc).join(', ')}</p></div>`; }).join(''),
  ...Object.fromEntries(D.CATEGORIES.flatMap(c => [[c.id + 'Title', esc(c.title)], [c.id + 'Sum', esc(c.summary)], [c.id + 'Stack', tech(c.stack)]])),
  backendRows: rows('backend', 'Another backend system', 'More backend systems', ['p-cloudhr', 'p-gatepass', 'p-bifpcl-operations-platform', 'p-hospital-patient-service-system', 'p-reliable-background-import-system']),
  fullstackRows: rows('fullstack', 'Another full-stack product', 'More full-stack products', ['p-csekuas', 'p-wpos']),
  dataRows: rows('data', 'More data and AI work', 'More data and AI work', ['p-bangladesh-electricity-demand-dataset']),
  hrName: esc(get('p-cloudhr').title), hrOut: esc(get('p-cloudhr').outcome), hrState: state(get('p-cloudhr')), hr: appDetail(get('p-cloudhr')),
  hosName: esc(get('p-hospital-patient-service-system').title), hosOut: esc(get('p-hospital-patient-service-system').outcome), hosState: state(get('p-hospital-patient-service-system')), hos: appDetail(get('p-hospital-patient-service-system')),
  svcName: esc(get('p-bifpcl-operations-platform').title), svcOut: esc(get('p-bifpcl-operations-platform').outcome), svcState: state(get('p-bifpcl-operations-platform')), svc: appDetail(get('p-bifpcl-operations-platform')),
  gateName: esc(split(get('p-gatepass').title).join(': ')), gateOut: esc(get('p-gatepass').outcome), gateState: state(get('p-gatepass')), gate: appDetail(get('p-gatepass')),
  jobName: esc(split(get('p-reliable-background-import-system').title)[0]), jobOut: esc(get('p-reliable-background-import-system').outcome), jobState: state(get('p-reliable-background-import-system')), job: appDetail(get('p-reliable-background-import-system')),
  kuName: esc(split(get('p-csekuas').title).join(': ')), kuOut: esc(get('p-csekuas').outcome), kuState: state(get('p-csekuas')), ku: appDetail(get('p-csekuas')),
  posName: esc(split(get('p-wpos').title).join(': ')), posOut: esc(get('p-wpos').outcome), posState: state(get('p-wpos')), pos: appDetail(get('p-wpos')),
  dataName: esc(cat('data').title), setName: esc(get('p-bangladesh-electricity-demand-dataset').title), setOut: esc(get('p-bangladesh-electricity-demand-dataset').outcome), set: appDetail(get('p-bangladesh-electricity-demand-dataset')),
  money: appDetail(get('p-moneyos')), moneyOut: esc(get('p-moneyos').outcome), moneyState: state(get('p-moneyos')), tripState: state(get('p-triptrack')), chessState: state(get('p-chess-clock')),
  trip: appDetail(get('p-triptrack')), tripOut: esc(get('p-triptrack').outcome),
  chess: appDetail(get('p-chess-clock')), chessOut: esc(get('p-chess-clock').outcome),
  jobs: exp.map(job).join(''), edus: D.EDUCATIONS.map(edu).join(''),
  axis: [2014, 2016, 2018, 2020, 2022, 2024, 2026].map(y => `<span style="left:${((y - T0) / (T1 - T0) * 100).toFixed(2)}%">${y}</span>`).join(''),
  about1: esc(about[0]), about2: esc(about[1]), about3: esc(about[2]),
  skills: D.SKILL_GROUPS.map(g => `<div><h3>${esc(g.heading)}</h3><p>${g.items.map(esc).join(', ')}</p></div>`).join(''),
};
let html = fs.readFileSync(path.join(root, 'home/index.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in V)) throw new Error('missing ' + k); return V[k]; });
const ids = D.VISIBLE_PROJECTS.map(p => slug(p.title)).filter(i => html.split(`id="${i}"`).length !== 2);
if (ids.length) throw new Error('not on the page exactly once: ' + ids);
const hidden = D.PROJECTS.filter(p => p.hidden).filter(p => html.replace(V.jobs, '').includes(esc(split(p.title)[0]))); // the work history may still name one
if (hidden.length) throw new Error('hidden project on page: ' + hidden.map(p => p.title));
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('home page:', (html.length / 1024).toFixed(0) + ' KB', D.VISIBLE_PROJECTS.length, 'projects');
