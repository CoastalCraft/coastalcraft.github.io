# Coastal Craft gallery publishing contract

## Locations

- Repository and publishing branch are `CoastalCraft/coastalcraft.github.io` and `master`.
- Season N manifest is `assets/seasons/season-N/gallery.json`, served at `https://coastalcraft.github.io/assets/seasons/season-N/gallery.json`.
- The gallery page is `/worlds/season-N/gallery/`. The season overview shows the first three items from the same manifest.
- Read `current` from `site-src/seasons.json` at the branch head. An explicit season can be used for an approved historical submission. Check that the season exists, has `hasGallery: true`, and already has a version 1 manifest. Adding a new season and its gallery route is a separate website update.

## JSON format

The complete [JSON Schema, Draft 2020-12](docs/gallery-manifest.schema.json) covers the envelope and all version 1 fields. Use UTF-8 JSON. Keep `season` consistent with the manifest path, every item and each asset path. IDs are globally unique, permanent and case-sensitive. Omit unavailable optional fields. Supply nonblank plain text. Dates are UTC calendar dates in `YYYY-MM-DD` format. `postedOn` records the original post date when known. `publishedOn` records first website publication and stays unchanged through metadata edits. The site displays the optional public contributor name where supplied. Preserve the distinction between the required alt text and an optional public caption.

For new submissions and Realm Story entries, use your corresponding source type, the item’s ID as the base filename in both asset folders, and the original image hash. `realm-story` is reserved for future integration. The two historical paths outside the regular image folder are reserved for the existing Season 8 map and Season 10 panorama.

### Example new screenshot

This synthetic example shows the complete envelope and optional properties. Hashes and asset paths are examples.

```json
{
  "version": 1,
  "season": 10,
  "items": [
    {
      "id": "s10-example-riverside",
      "season": 10,
      "image": {
        "path": "/assets/seasons/season-10/gallery/s10-example-riverside.webp",
        "width": 1600,
        "height": 900
      },
      "thumbnail": {
        "path": "/assets/seasons/season-10/thumbnails/s10-example-riverside.webp",
        "width": 520,
        "height": 293
      },
      "alt": "Lanterns along a stone bridge over a river",
      "title": "Riverside bridge",
      "caption": "The bridge at sunset.",
      "contributor": "ExampleCrafter",
      "postedOn": "2026-11-29",
      "publishedOn": "2026-11-30",
      "sourceType": "player-submission",
      "kind": "screenshot",
      "hash": {
        "sha256": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
        "basis": "original"
      }
    }
  ]
}
```

### Example historical artwork entry

```json
{
  "id": "s8-historical-01",
  "season": 8,
  "image": {
    "path": "/assets/seasons/season-8/spawn.webp",
    "width": 1063,
    "height": 715
  },
  "thumbnail": {
    "path": "/assets/seasons/season-8/thumbnails/spawn.webp",
    "width": 520,
    "height": 350
  },
  "alt": "Static map of Coral Crown spawn",
  "publishedOn": "2026-11-30",
  "sourceType": "historical",
  "kind": "artwork",
  "hash": {
    "sha256": "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "basis": "original"
  }
}
```

## Asset conventions

- Optimized image goes in `assets/seasons/season-N/gallery/<id>.webp`. Thumbnail goes in `assets/seasons/season-N/thumbnails/<id>.webp`. Manifest paths begin with `/`. For new entries, use IDs such as `s10-<lowercase-uuid>` and `sN-historical-NN` IDs identify migrated content.
- Preserve the aspect ratio. Rotate based on orientation metadata before encoding and strip metadata from the published copies. Prefer WebP at quality about 80–88 with a long edge up to 1,800 pixels. Keep native resolution when the input is smaller. Retain an animated format only when the animation is approved and fits the site's asset budget.
- Generate thumbnails at about 520 pixels on the long edge, typically WebP quality 75–82. Record the true width and height of each encoded file. Use the corresponding thumbnail even if the original image is small. Only thumbnails load with the gallery. The full image loads when opened.
- Publish approved images and public text only. Keep raw attachments, private IDs, message links, credentials, and internal metadata in the publisher’s private storage.

## Ordering and duplicate checks

New player submissions and Realm Story items appear above historical entries, sorted by `publishedOn` descending. Items with the same publication date retain their array order. Prepend a new item to break a same-day tie in favor of the latest publication. Historical items always retain their relative manifest order, even if a posting date is present, so the established archive order stays intact.

Compute lowercase SHA-256 over the original attachment bytes before optimization. Store it as `hash.sha256` with `basis: "original"`. A historical hash with `basis: "published"` identifies the published full-size file where the original was unavailable. Check original hashes across all season manifests before adding. When checking an older `published`-basis hash, compare it to the exact published bytes or the digest of an identical newly encoded full image. Exact digests do not identify crops or re-encoded variants. Treat a retry with the same ID and hash as already published. Reject an existing ID or asset path with different content. Preserve IDs and hashes during metadata edits.

## Publishing and removal

1. Read the head of `master` and the target manifest at that revision. Validate the entries, publication permission, IDs, dates, duplicate hashes and target paths.
2. Add the optimized image, thumbnail and revised manifest in one commit. With the GitHub Git database API, create the blobs and tree using the current tree as the base, create a child commit and update `refs/heads/master` with `force: false`. On a non-fast-forward update, reread the branch and manifest and reapply the change before retrying. Preserve unrelated entries and files. [Git reference API](https://docs.github.com/en/rest/git/refs#update-a-reference)
3. For removal, remove the entry by ID. Remove blobs from the current tree only when nothing else links to them, including season covers and other gallery entries. Removing an entry from the manifest alone removes it from all gallery views. This procedure leaves Git history and previously cached copies intact. Coordinate sensitive takedowns with the repository owner.
4. The server-side publisher needs repository **Contents: Read and write** and permission under branch rules to update `master`. Prefer an installed GitHub App or an approved fine-grained credential scoped to this repository. Keep credentials on the publisher. If repository policy requires review, obtain it through the existing branch process.
5. GitHub Pages publishes the root of `master`. Each commit still goes through Pages deployment and CDN propagation. Routine submissions update the manifest and images directly, with no HTML changes or website regeneration. Verify that the live JSON contains the expected ID and both image URLs return HTTP 200 before reporting publication. The workflow-scoped `GITHUB_TOKEN` does not trigger a branch-based Pages build. [GitHub Pages publishing behavior](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

The site copy describes submissions as planned. After The Captain’s command and Discord photo-forum button are deployed and verified, set `gallerySubmissionsLive` in `site-src/seasons.json` to `true`, regenerate once with `node scripts/build-site.mjs`, and publish the updated instructions.
