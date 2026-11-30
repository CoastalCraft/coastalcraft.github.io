# Coastal Craft website

Coastal Craft is a Minecraft Bedrock community established in 2017. This repository contains its community homepage and links to the independently published season archives and interactive maps.

GitHub Pages publishes `master` from the repository root. The site uses static HTML, CSS and a small JavaScript file. There is no build step. The `.nojekyll` file enables direct static publication.

## Local repositories

- Working root: `C:\Users\beauj\Desktop\GITHUB Repositories\Coastal Craft Website`
- Main site: `coastalcraft.github.io` inside that root
- Seasonal archives and maps: sibling `season-1` through `season-10` checkouts
- Read-only references: the old Desktop `coastalcraft.github.io` checkout and Documents `ChatGPT\Coastal Craft Website` checkout

## Site structure

- `index.html` contains the shared header, footer and Phase 1 landing sections. Keep navigation and footer markup in one place while the homepage is the only community page.
- `home.css` contains Coastal Hybrid tokens and reusable layout, banner, button, card, gallery, breadcrumb and status styles. Deep Ocean anchors the layout with Coastal Teal actions, Mesa Clay details, Sandstone headings and Sea Foam text.
- `assets/site.js` enhances the native navigation disclosures with a mobile menu, Escape handling and anchor focus. Links remain accessible with JavaScript disabled.
- `assets/` holds the existing favicon and verified world map imagery plus the approved Season 10 emblem. Store a future spawn WebP in `assets/images/heroes/` and retain the original PNG under `assets/images/seasons/season-10/`.
- Primary navigation covers Home, Community, Worlds, Resources, News and Join Us. Forthcoming destinations use labeled homepage sections. Future pages should use the same visual classes and centralize header and footer markup when the second community page is introduced.

## Development

Serve this checkout over HTTP at the server root. Verify desktop and mobile navigation, keyboard controls, fragment destinations, image paths and links into the separate season repositories. Keep the homepage coordinate redirect, legacy map redirects and all seasonal map exports intact. See [map archives](docs/map-archives.md) for migration history and [project status](PROJECT_STATUS.md) for the Phase 1 handoff.
