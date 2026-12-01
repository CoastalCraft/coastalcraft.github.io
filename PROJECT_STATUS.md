# Project status

## Phase 1

Implemented the static Coastal Hybrid homepage with responsive navigation, equal hero actions, a Season 10 feature, balanced community and member sections, a news empty state, ten season links, a resource directory, an application handoff and a footer. The directory and audience cards supply quick access without an additional repeated card collection.

Reused the website favicon, Season 10 and Season 9 map art, season and dimension links and map help content. The Season 1 history comes from its published-page source in the seasonal checkout. The approved Season 10 emblem and owner-supplied Minecraft Realm Portal Discord invite come from the Documents reference checkout. The invite serves as the existing application route. Current requirements, staff, guidelines, news and contact information were unavailable for publication.

The owner-supplied Season 10 Overworld spawn screenshot now appears in the homepage hero, season feature and social preview. The original PNG is preserved. The supplied screenshot had no window chrome, so the WebP derivative retains the full scenery and CSS controls its crop and overlays.

The separately named Desktop legacy checkout was absent at its listed path. Production, the legacy Google Site and the historical Wix site could not be reached from the available web and shell lookups. The existing website README is the source for the Pages branch and directory configuration. The current links were checked against local season checkouts.

## Multi-page navigation

The homepage highlights the current season and links to separate Community, Worlds, Resources, News and Join Us pages. Every submenu destination has a standalone static page with breadcrumbs, including forthcoming content. The shared navigation and footer are generated from one template. Former homepage section URLs forward to their replacement pages. Seasonal sites and legacy map redirects are outside the page generator. All 25 community URLs returned HTTP 200 in local verification. Internal and seasonal links, former bookmark redirects, and desktop and mobile Chromium menus passed.

## Verification

Checked page fragments, local asset paths and image dimensions, all 14 seasonal routes against the sibling checkouts, legacy coordinate bookmark redirects and desktop/mobile navigation logic. A local Chromium preview passed at 1440 × 1000 and 390 × 844. Verified desktop dropdowns, mobile menu and section links, Escape focus recovery, visible hero and image assets, and no horizontal overflow.

## Phase 2: Community content and Player Guide

- Published the About Coastal Craft, Community Guidelines, Membership Requirements and Player Guide pages. The guide has 15 standalone chapters with chapter navigation and eight source illustrations. The official Coastal Craft Season 10 Players Guide in Google Docs supplied the policies and chapter content. The existing site and season history supplied public history, imagery and application links.
- The guide gives conflicting consequences for duplication glitches. The public pages retain the prohibition and direct players to the Operators for the applicable consequence. Confirm the intended penalty and update the guide when resolved.
- The public edition omits internal voting and staff investigation or backup procedures. The original guide is unsuitable for public download in its current form. The source contains no tables requiring migration. No general minimum age or guaranteed application or review timeline was established.
- The historical screenshot archive directory is present at the expected local path. Review its contents and permissions in the gallery phase before publication.
- Staff, screenshot galleries, the SavageCraft wiki, live realm status, player activity, news, and the application FAQ remain placeholders. The application embed and map exports stay outside this phase. Production deployment is verified against the published URLs after pushing.

## Phase 3: Worlds and Season Archives

All ten season profiles and ten season galleries are implemented. Season 9 has Overworld, Nether and End viewers, plus its alternate Overworld marker viewer. Season 10 has Overworld and Nether viewers. Earlier seasons have historical images or artwork and no confirmed interactive viewer. The old Worlds map and gallery URLs remain available as season indexes. The old Current Season URL forwards to the Season 10 profile. The primary Worlds menu links to Current Season and Season Archives.

| Season | Name | Logo | Cover | History | Maps | Gallery | Screenshot Count |
|---|---|---|---|---|---|---|---:|
| 1 | Coastal Adventures | No official logo | Community build | Origin story | Unavailable | Screenshots | 3 |
| 2 | Mighty Mesa | No official logo | In-game map wall | Early season archive | Unavailable | Screenshots | 7 |
| 3 | Spawn Dome | No official logo | Static Wix map | March 15, 2017; commerce | Unavailable | Static map | 0 |
| 4 | Mesa Plateau | Shared orange banner | Spawn plaza | October 7, 2017 launch | Unavailable | Screenshots | 16 |
| 5 | Distant Lands | Shared orange banner | Coastal ship | Island settlement; announced August 2, 2018 | Unavailable | Screenshots | 9 |
| 6 | Savanna Isles | Shared orange banner | Original title artwork | Limited to surviving artwork | Unavailable | Title artwork | 0 |
| 7 | Triad Shores | Tricolor banner | Coastal harbor | Surviving world imagery and branding | Unavailable | Screenshots | 15 |
| 8 | Coral Crown | Teal coral banner | Supplied static spawn render | Spawn and world characteristics | Unavailable | Screenshots and static map | 31 |
| 9 | Sakura Shores | Pink cherry blossom banner | Blossom-lined build | Surviving imagery and world exports | Overworld, Nether, End | Screenshots | 18 |
| 10 | The Mighty Mesa Reborn | Existing Season 10 emblem | Approved spawn panorama | Current season overview | Overworld, Nether | Screenshots and spawn panorama | 2 |

### Sources and unresolved history

- Wix early season pages, the Season 4 announcement and the Season 5 launch announcement supplied the early season names, dates, descriptions and original Season 3 map. Generic images reused on the Wix season pages were excluded. The owner confirmed Spawn Dome and Mesa Plateau as the official names for Seasons 3 and 4. The older Wix pages used the general Coastal Craft label. Season 5’s date records publication of the launch announcement. Closing dates and other opening dates remain unverified.
- The Google Sites home and About pages were accessible and corroborated the community background. Their public navigation exposed no historical season collection. The separate old Desktop checkout was absent at the specified path.
- The completed local Discord screenshot archive provided season labels and images. The manifest lists 149 media records and no exact duplicate groups. Five same-scene or repeat assets were held from the gallery selection, including the Wix and Discord overlaps for Seasons 3–5, the alternate Triad Shores mushroom build view, and the duplicate Season 8 spawn map. Repeated emblems, unverified artwork, potentially private or unreadable signs, desktop UI captures and videos were excluded. Contributor names and Discord message metadata were omitted pending approval. The archive was left untouched.
- Five owner-supplied attachments were used with their confirmed assignments. Seasons 4–6 share one optimized logo asset. The Season 10 approved panorama and emblem were reused. Owners may confirm whether further screenshots, captions, attribution, historical dates or milestones can be published.

### Assets and verification

- The galleries contain 101 screenshots and renderings plus three historical-artwork items. Newly optimized assets total approximately 24.0 MB. The public site uses WebP thumbnails and larger WebP views, except where an existing optimized image is reused. Original supplied attachments and the source inventory were preserved outside the public repository.
- Season dates, logos, covers, map links and current status are maintained in `site-src/seasons.json`. Generate pages with `node scripts/build-site.mjs` as usual.
- Local checks covered 29 routes, 208 gallery image paths, historical logo assignments, coordinate redirects, and desktop and mobile Chromium gallery controls. Check the deployed archive, season pages, legacy entry points and interactive viewers after push.

## Phase 3.1: Gallery publishing foundation

All ten season galleries and overview previews now read independently published version 1 JSON manifests. All 104 existing items retain their asset paths, accessibility text and relative historical order. The migration includes 101 verified original posting dates and file hashes. Published captions and contributor names remain limited to approved public text. New submissions appear before historical items. The public gallery instructions now show The Captain upload command and the Discord photo forum submission button.

The publishing contract is in `GALLERY_INTEGRATION.md`, with the machine-readable schema in `docs/gallery-manifest.schema.json`. Routine gallery updates use a manifest and optimized images. The bot and Realm Story workflows are outside this phase. Local Chromium checks passed at desktop and mobile widths, including manifest-only additions and removals, ordering, plain-text rendering, lazy thumbnails and lightbox controls.

## Phase 4: SavageCraft showcase

The SavageCraft navigation menu opens the overview, Meet the Feature index and hosted wiki. The former wiki route and homepage bookmark still resolve to the wiki. The showcase uses the Season 10 spawn panorama and original SavageCraft artwork from the verified 1.1.0 source.

Published spotlights cover Cattails, Dragonfish Armor, Koi Fish, The T Bros and The Captain. Betta Fish and Aquarium Glass are documented as 1.2.0 release-candidate features. The repository has newer source revisions, with no GitHub Release or owner-confirmed shipment found for those features. The overview shows the last owner-confirmed realm baseline, dated November 19, 2026. The hosted wiki has a Dragonfish Scales entry and no dedicated armor entry.

Feature metadata, artwork provenance and publishing steps are tracked in [the spotlight workflow](docs/savagecraft-showcase.md).

The wiki now publishes from the dedicated [SavageCraft-Wiki repository](https://github.com/bsavage81/SavageCraft-Wiki) on GitHub Pages. Existing article anchors and the Coastal Craft wiki route resolve to the same entries at the new address.

## Future phases

- Review historical details and additional archive media as attribution and publication approval become available.
- Review approved Google Sites material for future migration.
- Confirm the existing Apps Script embed shows its access-code field in a live browser.
- Integrate The Captain realm status, player activity and season leaderboards.
- Develop the news, build highlights, events and realm and addon update publishing workflow.
