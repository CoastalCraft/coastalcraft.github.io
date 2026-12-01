import { readFile } from 'node:fs/promises';

const overviewPath = '/savagecraft/';
const indexPath = overviewPath + 'features/';
const artPath = '/assets/savagecraft/';
const hero = '/assets/images/heroes/season-10-spawn.webp';
const legacyWikiPath = '/resources/savagecraft/';

export async function addSavageCraftPages(pages, source, escape) {
  const { wikiUrl, realmBaseline, features } = JSON.parse(await readFile(new URL('savagecraft.json', source), 'utf8'));
  const featureById = new Map(features.map(feature => [feature.id, feature]));
  const featurePath = feature => indexPath + feature.id + '/';
  const link = (url, label, style = '') => `<a href="${escape(url)}"${style ? ` class="${style}"` : ''}>${escape(label)}</a>`;
  const image = ([filename, alt]) => `<img src="${artPath + escape(filename)}" alt="${escape(alt)}" loading="lazy">`;
  const breadcrumbs = (title, article = false) => `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li>${link('/', 'Home')}</li>${title !== 'SavageCraft' ? `<li>${link(overviewPath, 'SavageCraft')}</li>` : ''}${article ? `<li>${link(indexPath, 'Meet the Feature')}</li>` : ''}<li aria-current="page">${escape(title)}</li></ol></nav>`;
  const cards = collection => `<ul class="sc-grid">${collection.map(feature => `<li class="sc-card">
    <div class="sc-card-image">${image(feature.artwork[0])}</div>
    <div class="sc-card-copy">
      <p class="sc-label">${escape(feature.category)}</p>
      <h3>${link(featurePath(feature), feature.title)}</h3>
      <p>${escape(feature.summary)}</p>
    </div>
  </li>`).join('')}</ul>`;
  const newestFirst = [...features].sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''));
  const featured = newestFirst.filter(feature => feature.featured);
  const recent = newestFirst.filter(feature => !feature.featured && feature.published).slice(0, 3);
  const description = 'Explore the creatures, building materials, gear and characters that SavageCraft brings to Coastal Craft’s Minecraft Bedrock realm.';
  const indexDescription = 'Find something new to try on Coastal Craft, from breeding koi to crafting with shoreline fiber.';
  const overview = {
    path: overviewPath,
    title: 'SavageCraft',
    description,
    overviewLabel: 'SavageCraft Overview',
    wikiUrl,
    showcase: true,
    socialImage: hero,
    body: `<div class="sc-hero">
      <div class="wrap sc-hero-inner">
        ${breadcrumbs('SavageCraft')}
        <div class="sc-hero-copy">
          <img class="sc-logo" src="${artPath}pack-icon.png" alt="SavageCraft pack emblem" width="112" height="112">
          <h1>SavageCraft</h1>
          <p>${escape(description)}</p>
          <div class="sc-actions">${link(indexPath, 'Meet the Feature', 'sc-button')} ${link(wikiUrl, 'SavageCraft Wiki', 'sc-button sc-button-secondary')}</div>
        </div>
        <span class="sc-hero-credit">Coastal Craft · Season 10 spawn</span>
      </div>
    </div>
    <section class="wrap section sc-section">
      <h2>Featured spotlights</h2>
      ${cards(featured)}
    </section>
    ${recent.length ? `<section class="wrap section sc-section">
      <h2>Recently added</h2>
      ${cards(recent)}
    </section>` : ''}
    <section class="wrap section">
      <div class="sc-join">
        <div><h2>Play on Coastal Craft</h2><p>Explore SavageCraft in survival with the Coastal Craft community.</p>
        <p class="sc-version">Realm baseline confirmed ${escape(realmBaseline.confirmed)} · SavageCraft ${escape(realmBaseline.version)}</p></div>
        ${link('/join/', 'Join Coastal Craft', 'sc-button')}
      </div>
    </section>`
  };
  const index = {
    path: indexPath,
    title: 'Meet the Feature',
    description: indexDescription,
    showcase: true,
    body: `<div class="wrap section sc-intro">
      ${breadcrumbs('Meet the Feature')}
      <h1>Meet the Feature</h1>
      <p>${escape(indexDescription)}</p>
    </div>
    <section class="wrap section sc-section" aria-labelledby="spotlights">
      <h2 id="spotlights">All spotlights</h2>
      ${cards(newestFirst)}
    </section>`
  };

  const articles = newestFirst.map(feature => {
    const related = feature.related.map(id => {
      if (!featureById.has(id)) throw new Error(`Unknown related spotlight "${id}" in ${feature.id}`);
      return featureById.get(id);
    });
    const sections = ['What makes it special', 'Where to start', 'What you can do'];
    return {
      path: featurePath(feature),
      title: feature.title,
      description: feature.summary,
      hiddenFromNavigation: true,
      showcase: true,
      socialImage: artPath + feature.artwork[0][0],
      body: `<article class="wrap section sc-article">
        ${breadcrumbs(feature.title, true)}
        <header class="sc-article-head">
          <div>
            <p class="sc-label">${escape(feature.category)}</p>
            <h1>${escape(feature.title)}</h1>
            <p>${escape(feature.summary)}</p>
          </div>
          <figure class="sc-article-art">${image(feature.artwork[0])}<figcaption>${escape(feature.artwork[0][1])}</figcaption></figure>
        </header>
        <div class="sc-article-body">
          ${sections.map((heading, i) => `<section><h2>${heading}</h2><p>${escape(feature.content[i])}</p></section>`).join('')}
          ${link(wikiUrl + '#' + feature.wikiAnchor, 'Read the SavageCraft Wiki', 'sc-button')}
          ${feature.verifiedRelease ? `<p class="sc-version">Gameplay verified against SavageCraft ${escape(feature.verifiedRelease)}.</p>` : ''}
        </div>
        <div class="sc-art-strip">${feature.artwork.slice(1).map(art => `<figure>${image(art)}<figcaption>${escape(art[1])}</figcaption></figure>`).join('')}</div>
      </article>
      <section class="wrap section sc-section"><h2>Related spotlights</h2>${cards(related)}</section>`
    };
  });

  const legacyWiki = pages.find(page => page.path === legacyWikiPath);
  Object.assign(legacyWiki, {
    hiddenFromNavigation: true,
    redirectTo: wikiUrl,
    body: `<div class="wrap section">${link(wikiUrl, 'Open the SavageCraft Wiki')}</div>`
  });
  pages.splice(pages.findIndex(page => page.path === '/resources/'), 0, overview, index, ...articles);
}
