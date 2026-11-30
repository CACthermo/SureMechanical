# Page organization and alternate model — November 30, 2026

The homepage contains no `SureFoundationTimeline` import or rendered `.foundation-track`. It keeps the photo-led introduction and “From Design to the Field,” followed by compact service/story links, three approved project-photo previews, client proof and contact links. Visitors can reach the footer without passing through a scroll-pinned company animation.

Destinations:
- `/services/`: engineering, field installation and commercial equipment service.
- `/projects/`: full existing portfolio, search, icon view controls, expandable photo/name-only lists and galleries.
- `/our-story/`: existing About content and values, company timeline, People & Safety.
- `/contact/`: existing three collapsed forms. Bid/project and HR links open the matching form.

Header/footer links use these destinations and the active navigation item is marked. Homepage project previews link to the matching project card. Former homepage hash links for relocated sections continue to their new destination. Page titles, sitemap and robots references match the new structure. Existing form endpoints, submission behavior, approved copy and company claims are unchanged. Chuma’s future foundation story is still pending; no substitute narrative has been added.

## Alternate user-supplied model

Source: `room_air_conditioner(1).obj`, one of the original uploads dated November 14. Exact source geometry is retained at `public/models/room-air-conditioner.obj`. It replaces the old `roofunit01.obj` visual in the timeline finale only; no claim is made about an installed product, manufacturer, model number or performance.

`scripts/render-company-hologram.py` reproduces the transparent cyan views with Blender. Disabling even wire offsets avoids unbounded miters at the C4D mesh’s acute corners. The current top-down image’s visible top edge begins at204/530 of its canvas; the terminal duct anchor accounts for that padding. The same original pre-rendered, lightweight plan-to-isometric treatment is preserved, with no new runtime3D library.

## Validation

Pages static build/TypeScript and ESLint passed. Browser checks cover all five destinations and their internal fragments, mobile/desktop navigation, homepage footer access without a timeline, portfolio expansion/galleries/search, cross-page form deep links and reopening a closed form at the same hash, legacy bookmarks, and no-JavaScript entry pages. Existing mocked form tests remain in place; no live submissions were sent.

Typography/reduced-motion checks and timeline forward/reverse/resize checks passed after moving their test targets to the appropriate pages. A separate visual UX agent independently used desktop and phone navigation and wheel-scrolled the timeline, confirming the alternate model is distinct and crisp, its duct connection is aligned, and no broken images, overflow or browser errors were observed.
