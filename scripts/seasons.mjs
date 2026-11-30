const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const link = (url, label) => `<a href="${url}">${escape(label)}</a>`;
const url = season => `/worlds/season-${season.number}/`;

function image(asset, cssClass = '', lazy = true) {
  return `<img${cssClass ? ` class="${cssClass}"` : ''} src="${asset.src}" alt="${escape(asset.alt)}" width="${asset.width}" height="${asset.height}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
}

function date(value) {
  const label = new Intl.DateTimeFormat('en-US', {dateStyle:'long', timeZone:'UTC'}).format(new Date(value));
  return `<time datetime="${value}">${label}</time>`;
}

function dates(season) {
  return [
    season.start && `Opened ${date(season.start)}`,
    season.announcement && `Launch announced ${date(season.announcement)}`,
    season.end && `Closed ${date(season.end)}`
  ].filter(Boolean).join(' · ');
}

function actions(items, label) {
  return `<nav class="guide-related" aria-label="${label}">${items.map(([title, href]) => link(href, title)).join('')}</nav>`;
}

function seasonNav(season, current) {
  const path = url(season);
  const tabs = [
    [path, 'Overview'],
    season.maps.length && [path+'maps/', 'World Maps'],
    season.hasGallery && [path+'gallery/', 'Screenshot Gallery'],
  ].filter(Boolean);
  return `<div class="season-navigation">
        ${current !== path && season.logo ? image(season.logo, 'season-subpage-logo', false) : ''}
        <nav class="season-tabs" aria-label="Season ${season.number} navigation">${tabs.map(([href,label]) => `<a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
      </div>`;
}

function collection(seasons, current) {
  return `<ul class="season-collection">${seasons.map(season => {
    const active = season.number === current;
    const dateLine = dates(season);
    return `<li class="card season-entry${active ? ' season-entry-current' : ''}">
      <div class="season-entry-art${season.cover ? '' : ' season-entry-no-cover'}">
        ${season.cover ? image(season.coverThumb ?? season.cover, 'season-entry-cover') : ''}
        ${season.logo ? image(season.logo, 'season-entry-logo') : ''}
      </div>
      <div class="season-entry-copy">
        <p class="eyebrow">Season ${season.number} · ${active ? 'Current Season' : 'Archived'}</p>
        <h2>${link(url(season), season.name)}</h2>
        ${dateLine ? `<p class="note">${dateLine}</p>` : ''}
        <p>${escape(season.description)}</p>
      </div>
    </li>`;
  }).join('\n')}</ul>`;
}

function galleryGrid(season, preview = false) {
  return `<ul class="season-gallery" data-gallery-season="${season.number}"${preview ? ' data-gallery-preview' : ''} aria-busy="true"></ul>
      <p class="note" data-gallery-status role="status" hidden>Loading gallery images…</p>
      <noscript><p class="note">Enable JavaScript to browse the gallery.</p></noscript>`;
}

function archiveNav(season, seasons) {
  const index = seasons.indexOf(season);
  const newer = seasons[index - 1], older = seasons[index + 1];
  return actions([
    ...(older ? [[`Previous: ${older.name}`, url(older)]] : []),
    ['All seasons', '/worlds/archives/'],
    ...(newer ? [[`Next: ${newer.name}`, url(newer)]] : [])
  ], 'Season archive navigation');
}

function overview(season, seasons, current) {
  const path = url(season);
  const dateLine = dates(season);
  return `    <section class="wrap section season-profile" aria-label="Season overview">
      ${seasonNav(season,path)}
      ${season.cover ? `<figure class="season-profile-art">${image(season.cover,'season-profile-cover',false)}${season.logo ? image(season.logo,'season-profile-logo',false) : ''}</figure>` : season.logo ? image(season.logo,'season-logo',false) : ''}
      <p class="eyebrow">Season ${season.number} · ${season.number === current ? 'Current Season' : 'Archived'}</p>
      ${dateLine ? `<p class="note">${dateLine}</p>` : ''}
      ${season.number === 8 ? '<p class="note">Cover: static Coral Crown spawn map.</p>' : ''}
      ${season.maps.length ? `<div class="actions"><a class="button" href="${path}maps/">Explore world maps</a></div>` : ''}
      ${season.resources ? actions(season.resources,'Season resources') : ''}
      ${season.hasGallery ? `<h2>From the gallery</h2>
      ${galleryGrid(season,true)}
      <a class="button button-outline" href="${path}gallery/">View the season gallery</a>` : ''}
      ${archiveNav(season,seasons)}
    </section>`;
}

function mapsPage(season) {
  const cards = season.maps.map(map => `<li class="card">
      ${map.preview ? image(map.preview,'map-preview') : ''}
      <h2>${escape(map.name)}</h2><a class="button" href="${map.url}">Open interactive viewer</a>
    </li>`).join('');
  return `    <section class="wrap section season-profile" aria-label="Interactive map viewers">
      ${seasonNav(season,url(season)+'maps/')}
      <ul class="season-gallery dimension-cards">${cards}</ul>
      ${season.number===9 ? '<p><a href="/season-9/markers.index.html">Open the Overworld marker viewer</a></p>' : ''}
      <p class="note">The map viewers are snapshots of the world. Drag to pan, scroll or pinch to zoom.</p>
    </section>`;
}

function galleryPage(season, submissionsLive) {
  const instructions = 'Coastal Craft members can submit screenshots through The Captain’s <code>/gallery upload</code> command or the submission button in the Discord photo forum.';
  return `    <section class="wrap section season-profile" aria-label="Season gallery">
      ${seasonNav(season,url(season)+'gallery/')}
      <p>${submissionsLive ? instructions : 'Screenshot submissions are planned. Once The Captain’s gallery integration is live, Coastal Craft members will be able to use <code>/gallery upload</code> or the submission button in the Discord photo forum.'}</p>
      ${galleryGrid(season)}
      <dialog class="gallery-dialog" aria-label="Full-size season image">
        <div class="gallery-toolbar">
          <button type="button" data-previous>Previous</button>
          <span data-position aria-live="polite"></span>
          <button type="button" data-next>Next</button>
          <button type="button" data-close>Close</button>
        </div>
        <figure><img alt=""><figcaption></figcaption></figure>
      </dialog>
    </section>`;
}

export function seasonPages(data) {
  const seasons = [...data.seasons].sort((a,b)=>b.number-a.number);
  return seasons.flatMap(season => {
    const path = url(season);
    const title = season.number === data.current ? 'Current Season' : season.name;
    const common = {parent:'/worlds/archives/', socialImage:season.cover?.src};
    return [
      {...common,path,title,heading:season.name,description:season.description,currentSeason:season.number === data.current,hiddenFromNavigation:season.number !== data.current,
        legacy:season.number===data.current?['current-season','season-profile']:undefined,script:season.hasGallery?'/assets/gallery.js':undefined,body:overview(season,seasons,data.current)},
      ...(season.maps.length ? [{...common,parent:path,path:path+'maps/',title:'World Maps',heading:`${season.name} World Maps`,
        description:'Explore the available interactive dimensions for this season.',hiddenFromNavigation:true,body:mapsPage(season)}] : []),
      ...(season.hasGallery ? [{...common,parent:path,path:path+'gallery/',title:'Screenshot Gallery',heading:`${season.name} Gallery`,
        description:'Explore images preserved from this season.',hiddenFromNavigation:true,script:'/assets/gallery.js',body:galleryPage(season,data.gallerySubmissionsLive)}] : [])
    ];
  });
}

export function updateWorldPages(pages, data) {
  const seasons = [...data.seasons].sort((a,b)=>b.number-a.number);
  const current = seasons.find(season=>season.number===data.current);
  const by = path => pages.find(page=>page.path===path);
  const archive = by('/worlds/archives/');
  archive.description='Explore Coastal Craft’s seasons from the current world back to Coastal Adventures.';
  archive.body=`    <section class="wrap section" aria-label="Coastal Craft seasons">${collection(seasons,data.current)}</section>`;
  const old = by('/worlds/current-season/');
  Object.assign(old,{hiddenFromNavigation:true,legacy:undefined,redirectTo:url(current),
    description:'Find the current season profile and its world maps and gallery.',
    body:`    <section class="wrap section"><a class="button" href="${url(current)}">Visit ${escape(current.name)}</a></section>`});
  for(const [path,type,label] of [['/worlds/maps/','maps','World Maps'],['/worlds/galleries/','gallery','Screenshot Gallery']]) {
    const page = by(path);
    Object.assign(page,{hiddenFromNavigation:true,description:`${label} content is organized by season. Choose a season below.`,
      body:`    <section class="wrap section"><ul class="archive-grid">${seasons.filter(season => type === 'maps' ? season.maps.length : season.hasGallery).map(s=>`<li>${link(url(s)+type+'/',`Season ${s.number}: ${s.name}`)}</li>`).join('')}</ul></section>`});
  }
  const history = by('/community/history/');
  history.description='Coastal Craft began as Coastal Adventures. Hybrinit recruited members through the old Minecraft forums in 2017.';
  history.body=`    <article class="wrap section guide-copy">
      <h2>From Coastal Adventures to The Mighty Mesa Reborn</h2>
      <p>The early archive records Mighty Mesa in Season 2, the arrival of commerce in Season 3, and the launch of Season 4 in October 2017. Season 5’s announcement describes settling an island with room for a village.</p>
      <p>Surviving season artwork identifies Savanna Isles, Triad Shores, Coral Crown and Sakura Shores. The current season, The Mighty Mesa Reborn, continues the tradition of building together around a shared spawn.</p>
      <p>${link('/worlds/archives/','Browse the season archive')}</p>
      <ul class="archive-grid">${[...seasons].reverse().map(s=>`<li>${link(url(s),`Season ${s.number}: ${s.name}`)}</li>`).join('')}</ul>
    </article>`;
}
