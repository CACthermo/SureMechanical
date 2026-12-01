# Page organization and alternate model — November 30, 2026

The homepage contains no `SureFoundationTimeline` import or rendered `.foundation-track`. It keeps the photo-led introduction and “From Design to the Field,” followed by compact service/story links, three approved project-photo previews, client proof and contact links. Visitors can reach the footer without passing through a scroll-pinned company animation.

Destinations:
- `/services/`: engineering, field installation and commercial equipment service.
- `/projects/`: full existing portfolio, search, icon view controls, expandable photo/name-only lists and galleries.
- `/our-story/`: existing About content and values, company timeline, People & Safety.
- `/contact/`: existing three collapsed forms. Bid/project and HR links open the matching form.

Header/footer links use these destinations and the active navigation item is marked. Homepage project previews link to the matching project card. Former homepage hash links for relocated sections continue to their new destination. Page titles, sitemap and robots references match the new structure. Existing form endpoints, submission behavior, approved copy and company claims are unchanged. Chuma’s future foundation story is still pending; no substitute narrative has been added.

## Alternate user-supplied model

Source now selected: `CONTROL_AIRE_RemoteController_(1).obj`, the third original option from the November 14 uploads. Its supplied geometry is retained at `public/models/control-aire-controller.obj`. The earlier room-AC option remains available in the repository; the timeline now references controller front and isometric views only. No product, manufacturer or performance claim is added to the website copy.

`scripts/render-company-hologram.py -- --model controller` reproduces the selected cyan views with Blender; `--model room-ac` retains the previous option. Original MTL textures were not supplied, so the same custom cyan holographic material is used on the actual OBJ geometry. The controller uses a portrait 800×650 canvas and the terminal duct anchor accounts for its visible front-view top edge at50/650. This preserves a flat-to-isometric transition without a runtime3D library.

## Validation

Pages static build/TypeScript and ESLint passed. Browser checks cover all five destinations and their internal fragments, mobile/desktop navigation, homepage footer access without a timeline, portfolio expansion/galleries/search, cross-page form deep links and reopening a closed form at the same hash, legacy bookmarks, and no-JavaScript entry pages. Existing mocked form tests remain in place; no live submissions were sent.

Typography/reduced-motion checks and timeline forward/reverse/resize checks passed after moving their test targets to the appropriate pages. A separate visual UX agent independently used desktop and phone navigation and wheel-scrolled the timeline, confirming the alternate model is distinct and crisp, its duct connection is aligned, and no broken images, overflow or browser errors were observed.

## Preview parity

The private preview is built from the same Next static export as the PR. Comparison verifies identical application assets and HTML after removing the declared preview-only head tags. The intentional differences are the preview badge/form blocking script, CSP restrictions on form delivery, noindex metadata and a disallow-all robots file. These safeguards are applied only to the preview copy; they are not part of the company production build. A `preview-provenance.json` in the separate preview repository records the exact company PR commit it represents.
