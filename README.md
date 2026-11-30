# Coastal Craft website

Coastal Craft is a Minecraft Bedrock community established in 2017. This repository contains its community homepage and links to the independently published season archives and interactive maps.

GitHub Pages publishes `master` from the repository root. The site uses static HTML, CSS and a small JavaScript file. The repository commits generated HTML. GitHub Pages serves the files directly. The `.nojekyll` file enables direct static publication.

## Local repositories

- Working root: `C:\Users\beauj\Desktop\GITHUB Repositories\Coastal Craft Website`
- Main site: `coastalcraft.github.io` inside that root
- Seasonal archives and maps: sibling `season-1` through `season-10` checkouts
- Read-only references: the old Desktop `coastalcraft.github.io` checkout and Documents `ChatGPT\Coastal Craft Website` checkout

## Site structure

- `site-src/home.html` and `site-src/pages.json` define the homepage and the Community, Worlds, Resources, News and Join Us pages. `scripts/build-site.mjs` generates their static HTML using one shared header, footer and breadcrumb layout.
- `home.css` contains Coastal Hybrid tokens and reusable layout, banner, button, card, gallery, breadcrumb and status styles. Deep Ocean anchors the layout with Coastal Teal actions, Mesa Clay details, Sandstone headings and Sea Foam text.
- `assets/site.js` enhances the native navigation disclosures with a mobile menu and Escape handling. Links remain accessible with JavaScript disabled.
- `assets/` holds the existing favicon and verified world map imagery plus the approved Season 10 emblem. The spawn WebP lives in `assets/images/heroes/` and its original PNG is under `assets/images/seasons/season-10/`.
- Primary navigation covers Home, Community, Worlds, Resources, News and Join Us. Every primary destination and submenu has its own URL. Forthcoming content lives on clearly labeled standalone pages.

## Season archive

Edit `site-src/seasons.json` to maintain season metadata, branding, covers and viewer links. Set `current` to the active season number. Season routes and the primary Worlds links are generated from that data. See [Gallery publishing](GALLERY_INTEGRATION.md) for the independent per-season manifests. Keep optimized images under `assets/seasons/` and leave the source archive and generated world maps in their existing locations.

## Development

After editing page content or the shared layout, run `node scripts/build-site.mjs` and commit the generated HTML with its source edits. Serve this checkout over HTTP at the server root. Verify desktop and mobile navigation, keyboard controls, fragment destinations, image paths and links into the separate season repositories. Keep the homepage coordinate redirect, legacy map redirects and all seasonal map exports intact. See [map archives](docs/map-archives.md) for migration history and [project status](PROJECT_STATUS.md) for the Phase 1 handoff.
