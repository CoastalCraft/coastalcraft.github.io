# Publishing a Meet the Feature spotlight

1. Check the SavageCraft changelog, release source and hosted wiki. Confirm the feature shipped before adding it to the public collection. Track a realm deployment separately from a source version or public release.
2. Add an entry to `site-src/savagecraft.json` with a unique kebab-case `id`, title, category, summary, artwork filenames and alt text, wiki anchor, and three short paragraphs covering what makes the feature special, how to find it and what players can do with it. Set `published` to the article publication date in ISO format when known. Add the confirmed `verifiedRelease`, choose whether to set `featured`, and list related published feature IDs. The generator sorts dated entries newest first and highlights up to three recent entries outside the featured collection.
3. Put approved artwork in `assets/savagecraft/` and record its source below. The first image serves as the card and article lead. Additional images appear beneath the article. Keep pixel art unchanged and optimize larger screenshots.
4. Run `node scripts/build-site.mjs` from the website repository. Review the generated overview, index and new article. Check the routes, assets and wiki anchor before committing both the source and generated HTML.
5. Fetch `origin/master` before committing and publishing. If gallery updates arrived, integrate them and rerun the build. Push to `master` and verify the public article on GitHub Pages.

## Initial sources

The confirmed 1.1.0 baseline and feature provenance come from the [SavageCraft changelog](https://github.com/bsavage81/SavageCraft/blob/99b678197811d4a62a06c952b6ca596b9e95cb3f/CHANGELOG.md), [1.1.0 source](https://github.com/bsavage81/SavageCraft/tree/78720daa60) and [hosted SavageCraft Wiki](https://savagecraft-player-guide.bsavage81.chatgpt.site/). Gameplay claims also draw on the release's recipes, spawn rules, equipment scripts and character registry. The armor spotlight links to the wiki's scale entry.

The hero reuses the Coastal Craft Season 10 spawn panorama at `assets/images/heroes/season-10-spawn.webp`. These files are byte-for-byte copies from SavageCraft commit `78720daa60`.

| Website asset | SavageCraft source |
| --- | --- |
| `pack-icon.png` | `RP/pack_icon.png` |
| `cattail-fiber.png` | `RP/textures/items/savage_cattail_fiber.png` |
| `fiber-block.png` | `RP/textures/blocks/savage_fiber_block.png` |
| `fiber-thatch.png` | `RP/textures/blocks/savage_fiber_thatch.png` |
| `dragonfish-chestplate.png` | `RP/textures/items/dragonfish_chestplate.png` |
| `dragonfish-helmet.png` | `RP/textures/items/dragonfish_helmet.png` |
| `dragonfish-boots.png` | `RP/textures/items/dragonfish_boots.png` |
| `koi-bucket.png` | `RP/textures/items/savage_koi_bucket.png` |
| `koi.png` | `wiki/assets/savage_koi.png` |
| `tim.png` | `RP/textures/ui/characters/savage_tim.png` |
| `tom.png` | `RP/textures/ui/characters/savage_tom.png` |
| `tam.png` | `RP/textures/ui/characters/savage_tam.png` |
| `captain.png` | `RP/textures/ui/characters/savage_captain.png` |
| `captains-sword.png` | `RP/textures/items/savage_captains_sword.png` |
