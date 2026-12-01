import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { seasonPages, updateWorldPages } from './seasons.mjs';
import { addSavageCraftPages } from './savagecraft.mjs';

const source = new URL('../site-src/', import.meta.url);
const root = new URL('../', import.meta.url);
const pages = JSON.parse(await readFile(new URL('pages.json', source), 'utf8'));
const seasons = JSON.parse(await readFile(new URL('seasons.json', source), 'utf8'));
updateWorldPages(pages, seasons);
pages.push(...seasonPages(seasons));
const currentSeason = `/worlds/season-${seasons.current}/`;
const useCurrentSeason = html => html.replaceAll('{{current-season}}', currentSeason);
const home = useCurrentSeason(await readFile(new URL('home.html', source), 'utf8'));
const origin = 'https://coastalcraft.github.io';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
await addSavageCraftPages(pages, source, escape);
const groups = pages.filter(page => page.path.split('/').filter(Boolean).length === 1);
const anchor = (url, text, current = '') => `<a href="${url}"${url === current ? ' aria-current="page"' : ''}>${escape(text)}</a>`;
const brand = '<a class="brand" href="/"><img src="/assets/coastalcraft.svg" width="36" height="36" alt="">Coastal Craft</a>';

function children(group) {
  const visible = pages.filter(page => !page.hiddenFromNavigation && page.path.startsWith(group.path) && /^[^/]+\/$/.test(page.path.slice(group.path.length)));
  return group.path === '/worlds/' ? visible.sort((a, b) => Number(Boolean(b.currentSeason)) - Number(Boolean(a.currentSeason))) : visible;
}

function navigation(current) {
  return `<header class="site-header">
    <div class="wrap header-inner">
      ${brand}
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-nav" hidden>Menu</button>
      <nav class="site-nav" id="site-nav" aria-label="Primary navigation">
        <a class="nav-home" href="/"${current === '/' ? ' aria-current="page"' : ''}>Home</a>
        ${groups.map(group => `<details class="nav-group${group.path === '/join/' ? ' nav-join' : ''}${current.startsWith(group.path) ? ' nav-active' : ''}">
          <summary>${escape(group.title)}</summary>
          <ul>
            <li>${anchor(group.path, group.overviewLabel ?? group.title + ' overview', current)}</li>
            ${children(group).map(page => `<li>${anchor(page.path, page.title, current)}</li>`).join('\n            ')}${group.wikiUrl ? `\n            <li>${anchor(group.wikiUrl, 'SavageCraft Wiki')}</li>` : ''}
          </ul>
        </details>`).join('\n        ')}
      </nav>
    </div>
  </header>`;
}

const legacy = Object.fromEntries(pages.flatMap(page => (page.legacy ?? []).map(id => ['#' + id, page.path])));
const footer = `<footer class="site-footer">
    <div class="wrap footer-inner">
      <div>${brand}<p>Established 2017 · Minecraft Bedrock community</p></div>
      <nav aria-label="Footer navigation">
        ${anchor('/community/', 'Community')} ${anchor('/community/guidelines/', 'Rules & guidelines')}
        ${anchor(currentSeason + 'maps/', 'World maps')} ${anchor('/resources/', 'Member resources')}
        ${anchor('https://discord.gg/G47GmuJDwB', 'Realm Portal on Discord')}
      </nav>
    </div>
  </footer>`;

async function pageBody(page) {
  if (page.showcase) return page.body;
  const group = groups.find(group => page.path.startsWith(group.path));
  const parents = [];
  let parent = page.parent ? pages.find(candidate => candidate.path === page.parent) : pages.find(candidate => candidate !== group && candidate !== page && page.path.startsWith(candidate.path));
  while (parent) {
    parents.unshift(parent);
    parent = pages.find(candidate => candidate.path === parent.parent);
  }
  const body = page.bodyFile ? useCurrentSeason(await readFile(new URL(page.bodyFile, source), 'utf8')).trimEnd() : page.body;
  const cards = page === group ? `<ul class="archive-grid page-links">${children(group).map(child => `<li>${anchor(child.path, child.title)}</li>`).join('')}</ul>` : '';
  return `    <div class="wrap section page-intro">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li>${anchor('/', 'Home')}</li>${group !== page ? `<li>${anchor(group.path, group.title)}</li>` : ''}${parents.map(parent => `<li>${anchor(parent.path, parent.heading ?? parent.title)}</li>`).join('')}<li aria-current="page">${escape(page.title)}</li></ol></nav>
      <h1>${escape(page.heading ?? page.title)}</h1>
      <p>${escape(page.description)}</p>
${cards ? "      " + cards : ""}
    </div>
${body ?? ''}`;
}

for (const page of [{path:'/', title:'A World Worth Exploring', description:'The home of Coastal Craft, a Minecraft Bedrock community established in 2017. Explore ten seasons, find member resources, or learn how to join.'}, ...pages]) {
  const homepage = page.path === '/';
  const redirect = homepage ? `<script>
    // Preserve legacy map coordinates and links to the former homepage sections.
    if (/^#(?:rx=|rz=|[-\\d]+,[-\\d]+,)/.test(location.hash)) {
      location.replace('/season-9/' + location.search + location.hash);
    } else {
      const routes = ${JSON.stringify(legacy)};
      if (Object.hasOwn(routes, location.hash)) location.replace(routes[location.hash] + location.search);
    }
  </script>` : '';
  const filename = new URL('.' + page.path + 'index.html', root);
  await mkdir(new URL('./', filename), {recursive:true});
  await writeFile(filename, `<!doctype html>
<!-- Generated by scripts/build-site.mjs. Edit site-src/ or the shared layout. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(homepage ? 'Coastal Craft · ' + page.title : page.title + ' · Coastal Craft')}</title>
  <meta name="description" content="${escape(page.description)}">
  <meta name="theme-color" content="#10262F">
  <link rel="icon" href="/assets/coastalcraft.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/home.css">${page.showcase ? '\n  <link rel="stylesheet" href="/assets/savagecraft/showcase.css">' : ''}
  <link rel="canonical" href="${new URL(page.redirectTo ?? page.path, origin)}">
  <meta property="og:title" content="${escape(page.title)} · Coastal Craft">
  <meta property="og:image" content="${origin + (page.socialImage ?? '/assets/images/heroes/season-10-spawn.webp')}">
${redirect ? "  " + redirect : ""}
  <script src="/assets/site.js" defer></script>${page.redirectTo ? `\n  <meta http-equiv="refresh" content="0;url=${page.redirectTo}">` : ''}${page.script ? `\n  <script src="${page.script}" defer></script>` : ''}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${navigation(page.path)}
  <main id="main" tabindex="-1"${page.showcase ? ' class="savagecraft"' : ''}>
${homepage ? home.trimEnd() : await pageBody(page)}
  </main>
  ${footer}
</body>
</html>
`.replace(/^[ \t]+$/gm, ''));
}
