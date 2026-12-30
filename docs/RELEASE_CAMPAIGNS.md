# Website and social release workflow

Update the artist website on a dedicated branch and use its Vercel Preview for founder review. Keep a release’s slug stable after publication. Each release page can be shared directly at `https://www.jacksonyandell.com/releases/<slug>`. GitHub `main` feeds Production.

## Content files

- `src/data/releases.ts` holds singles, credits, verified service URLs, videos, the featured release, and the studio update. ISO dates use `YYYY-MM-DD`. The date shown to visitors is independent of campaign status.
- `src/data/socialLinks.ts` holds the artist identity and verified artist profile URLs. Use a release-specific product or recording link on a single page and an artist profile link in the streaming or follow sections.
- `public/artwork/` holds cleared web artwork, thumbnails, and photos. Keep masters, raw camera files, review exports, and private share URLs in the studio’s existing storage.
- The build prerenders the home page, each release page, the sitemap, and the 404 page. It derives social image URLs and canonical URLs from the same records as the visible pages.

## Pre-release

1. Reconcile title, approved artwork, scheduled date, credited names and roles, and HyperFollow in DistroKid. Record the metadata verification date.
2. Set `publication.status` to `pre-release` and supply the official `preSaveUrl`. Set the featured slug when the new single takes over the homepage.
3. Open HyperFollow in Safari and verify the artist, title, and pre-save or pre-order behavior. If there is a cleared public teaser, record its official URL and thumbnail.
4. Run `npm run lint`, `npm run test:run`, and `npm run build`. In Preview, review mobile and desktop layouts, the cover, credits, dates, CTAs, and the release page’s source HTML. Ask Chris to approve the exact Preview before merging.
5. Prepare social copy using that same date, artwork, and destination. Share the canonical release page after it is live on Production. The distributor’s verified HyperFollow can be used earlier.

## Release day

1. Open the release-specific destinations and verify the full single is available in the intended territory. A delivered dashboard, scheduled date, preorder, and preview clip are evidence of different milestones.
2. Change the record to `publication.status: 'released'`, set `availabilityVerifiedOn`, and supply at least one verified release-specific streaming URL. For stores still rolling out, add links as verified. This change places the single in the discography and changes the campaign CTA to the first verified store.
3. Rebuild and review the Vercel Preview. After Chris approves the Preview, merge through GitHub and verify the production homepage, permanent release URL, links, and raw HTML metadata. Verify that the canonical social image URL returns the approved cover.
4. Coordinate the website’s status and approved links with the artist’s social and bio-link updates. Social publishing and scheduling are handled separately by the authorized account owner.

## Video release

Open the video on the official channel and verify it is public and cleared for the campaign. Add the public watch URL, title, verification date, and an approved thumbnail to the associated single. Identify teasers as teasers. Add full music videos when the official public watch page is available.

## Post-release

Keep release URLs and artwork stable. Add verified platform links and confirmed credits as they become available. Remove obsolete preorder copy from campaign materials, review destinations periodically, and switch the homepage feature for the next campaign. An in-production studio update can appear independently of the discography.

See [the December 30 reconciliation record](CONTENT_RECONCILIATION_2026-12-30.md) for the source snapshot and outstanding approvals.
