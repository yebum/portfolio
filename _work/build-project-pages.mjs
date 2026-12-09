import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const origin = 'https://www.yebumko.com';
const source = await readFile(resolve(root, 'js/data.js'), 'utf8');
const context = { window: {} };
runInNewContext(source, context, { filename: 'js/data.js', timeout: 1000 });
runInNewContext(await readFile(resolve(root, 'js/image-sizes.js'), 'utf8'), context, { filename: 'js/image-sizes.js', timeout: 1000 });
const projects = context.window.PORTFOLIO.projects;
const imageSizes = context.window.PORTFOLIO_IMAGE_SIZES;
const template = await readFile(resolve(root, 'index.html'), 'utf8');
const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const excerpt = value => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, 180);
const setMeta = (html, attribute, name, value) => html.replace(
  new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*(">)`),
  (_, start, end) => start + escape(value) + end,
);

const urls = [origin + '/'];
for (const project of projects) {
  if (!/^[A-Za-z0-9-]+$/.test(project.id)) throw new Error(`Unsafe project ID: ${project.id}`);
  const url = `${origin}/work/${project.id}/`;
  const title = `${project.fullTitle} — Yebum Ko`;
  const description = excerpt(project.lead || project.context);
  const image = `${origin}/assets/img/${encodeURIComponent(project.cover)}.webp`;
  const structured = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CreativeWork',
    name: project.fullTitle, description, image, url,
    dateCreated: project.year,
    creator: { '@type': 'Person', name: '고예범', url: origin + '/' },
  }).replace(/</g, '\\u003c');
  const staticStory = project.caseStudy
    ? ['problem', 'solution', 'result'].map(key => project.caseStudy[key]).filter(Boolean)
      .map(item => `<section><h2>${escape(item.summary)}</h2>${(item.body || []).map(line => `<p>${escape(line)}</p>`).join('')}</section>`).join('')
    : (project.sections || []).map(item => `<section><h2>${escape(item.label)}</h2><p>${escape(item.body)}</p></section>`).join('');
  const staticRetro = project.retrospective?.items?.length
    ? `<section><h2>${escape(project.retrospective.title)}</h2>${project.retrospective.items.map(item => `<h3>${escape(item.label)}</h3><p>${escape(item.body)}</p>`).join('')}</section>`
    : '';
  const staticArtists = project.media.artists?.length
    ? `<section><h2>Artists</h2>${project.media.artists.map(a => `<h3 id="${escape(a.key)}">${escape(a.name)}</h3><p>${escape(a.songs)}</p><p>${escape(a.note)}</p>`).join('')}</section>`
    : '';
  const dimensions = imageSizes[project.cover];
  const small = imageSizes[`${project.cover}-sm`];
  const heroAttributes = dimensions ? ` width="${dimensions[0]}" height="${dimensions[1]}"${small ? ` srcset="/assets/img/${encodeURIComponent(project.cover)}-sm.webp ${small[0]}w, /assets/img/${encodeURIComponent(project.cover)}.webp ${dimensions[0]}w" sizes="(max-width: 820px) 100vw, 65vw"` : ''}` : '';
  const disciplineLabels = project.disciplines.map(key => context.window.PORTFOLIO.disciplines.find(item => item.key === key)?.label || key).join(' / ');
  const staticDetail = `<article class="pd static-project" aria-labelledby="pd-title">
    <div class="pd-bar"><a class="back mono" href="/#/index">← Index</a></div>
    <section class="pd-hero site-pad"><div class="pd-hero-layout">
      <div class="pd-hero-copy">
        <div class="pd-hero-meta mono"><span>${escape(disciplineLabels)}</span><span>${escape(project.year)}</span></div>
        <div class="pd-hero-heading"><h1 class="display" id="pd-title">${escape(project.fullTitle)}</h1><p class="pd-ctx">${escape(project.context)}</p></div>
      </div>
      <figure class="pd-hero-media"><img src="/assets/img/${encodeURIComponent(project.cover)}.webp" alt="${escape(project.fullTitle)}"${heroAttributes} fetchpriority="high" decoding="async"></figure>
    </div></section>
    <div class="static-project-copy"><p class="pd-lead">${escape(project.lead)}</p>${['MATMI', 'SilgamSujevi', 'BeyondTheCenter', 'TeamPL'].includes(project.id) ? `<p><a href="/#/process/${project.id}">AI 활용과 제작 과정 살펴보기 ↗</a></p>` : ''}${staticStory}${staticRetro}${staticArtists}</div>
  </article>`;
  let html = template
    // The home reel is hidden on direct project URLs; do not fetch its hero image.
    .replace(/(<img )src="assets\/img\/Neuroscape-Reel.webp" srcset=/, '$1data-src="assets/img/Neuroscape-Reel.webp" data-srcset=')
    .replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n  <base href="/">')
    .replace('<main id="home" class="view">', '<main id="home" class="view" hidden>')
    .replace('<main id="detail" class="view" hidden></main>', `<main id="detail" class="view">${staticDetail}</main>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<script type="application\/ld\+json">.*?<\/script>/, `<script type="application/ld+json">${structured}</script>`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:type', 'article');
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:image', image);
  if (!imageSizes[project.cover]) throw new Error(`Missing cover dimensions: ${project.cover}`);
  html = setMeta(html, 'property', 'og:image:width', imageSizes[project.cover][0]);
  html = setMeta(html, 'property', 'og:image:height', imageSizes[project.cover][1]);
  html = setMeta(html, 'property', 'og:image:alt', project.fullTitle);
  const dir = resolve(root, 'work', project.id);
  await mkdir(dir, { recursive: true });
  await writeFile(resolve(dir, 'index.html'), html.trimEnd() + '\n');
  urls.push(url);
}
// Old URLs of projects that were merged into another one keep working.
for (const [from, to] of Object.entries(context.window.PORTFOLIO.redirects || {})) {
  if (!/^[A-Za-z0-9-]+$/.test(from) || !/^[A-Za-z0-9/-]+$/.test(to)) throw new Error(`Unsafe redirect: ${from}`);
  const target = `/#/work/${to}`;
  const canonical = `${origin}/work/${to.split('/')[0]}/`;
  const dir = resolve(root, 'work', from);
  await mkdir(dir, { recursive: true });
  await writeFile(resolve(dir, 'index.html'), `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>Yebum Ko</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${canonical}">
  <meta http-equiv="refresh" content="0; url=${target}">
</head>
<body><a href="${target}">${canonical}</a></body>
</html>
`);
}
const processUrl = `${origin}/process/`;
let processHtml = template
  .replace(/(<img )src="assets\/img\/Neuroscape-Reel.webp" srcset=/, '$1data-src="assets/img/Neuroscape-Reel.webp" data-srcset=')
  .replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n  <base href="/">')
  .replace('<main id="home" class="view">', '<main id="home" class="view" hidden>')
  .replace('<main id="process" class="process-page view" hidden', '<main id="process" class="process-page view"')
  .replace(/<title>[^<]*<\/title>/, '<title>Process — Yebum Ko</title>')
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${processUrl}">`);
processHtml = setMeta(processHtml, 'name', 'description', '고예범의 AI 활용 제작 과정: 지식 역량, AI 초안을 고르고 손으로 보정하는 기준, MATMI 보정 기록과 세 작품의 제작 범위.');
processHtml = setMeta(processHtml, 'property', 'og:url', processUrl);
processHtml = setMeta(processHtml, 'property', 'og:title', 'Process — Yebum Ko');
processHtml = setMeta(processHtml, 'property', 'og:description', 'AI로 빠르게 만들고 손으로 끝까지 다듬는 제작 과정과 실제 보정 기록.');
await mkdir(resolve(root, 'process'), { recursive: true });
await writeFile(resolve(root, 'process/index.html'), processHtml.trimEnd() + '\n');
urls.push(processUrl);
const letterUrl = `${origin}/letter/`;
let letterHtml = template
  .replace(/(<img )src="assets\/img\/Neuroscape-Reel.webp" srcset=/, '$1data-src="assets/img/Neuroscape-Reel.webp" data-srcset=')
  .replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n  <base href="/">')
  .replace('<main id="home" class="view">', '<main id="home" class="view" hidden>')
  .replace('<main id="letter" class="letter-page view" hidden', '<main id="letter" class="letter-page view"')
  .replace(/<title>[^<]*<\/title>/, '<title>자기소개서 — 고예범</title>')
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${letterUrl}">`);
letterHtml = setMeta(letterHtml, 'name', 'description', '고예범 자기소개서: 경험 설계, 감각을 기준으로 바꾸는 디자인, 직접 구현, AI 활용, 협업 역량과 포트폴리오 속 증명 자료.');
letterHtml = setMeta(letterHtml, 'property', 'og:url', letterUrl);
letterHtml = setMeta(letterHtml, 'property', 'og:title', '자기소개서 — 고예범');
letterHtml = setMeta(letterHtml, 'property', 'og:description', '보이지 않는 신호를 사람이 느끼는 경험으로 만드는 인터랙티브 콘텐츠 개발자.');
await mkdir(resolve(root, 'letter'), { recursive: true });
await writeFile(resolve(root, 'letter/index.html'), letterHtml.trimEnd() + '\n');
urls.push(letterUrl);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(resolve(root, 'sitemap.xml'), sitemap);
console.log(`Built ${projects.length} project pages and sitemap.xml`);
