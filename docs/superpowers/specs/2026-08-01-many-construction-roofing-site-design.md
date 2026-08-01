# Many Construction And Improvements Roofing Site Design

Date: 2026-08-01  
Status: Approved in conversation and independent specification review

## Objective

Create a cinematic, responsive, conversion-focused first website for Many Construction And Improvements. The public experience is roofing-first, uses the company's own Facebook imagery as documentary material, and turns interested visitors into phone calls without implying that a form, email, CRM, scheduling tool, or emergency dispatch system exists.

The release must feel distinctive and premium while remaining truthful, fast, accessible, and useful on a phone.

## Approved Business Facts

The following facts are approved for public use:

- Public business name: Many Construction And Improvements
- Primary public phone: +1 973-392-7680
- Phone behavior: calls only; do not advertise SMS support
- Public location wording: Hillside, New Jersey
- Public service-area wording: Hillside and nearby North Jersey communities
- Public rating summary: 5.0 from 27 Google reviews, supplied by the user on 2026-08-01
- Monday through Friday hours: 6:30 AM-7:00 PM
- Saturday hours: 6:30 AM-6:00 PM
- Sunday hours: Closed
- Public positioning: roofing first, with exterior and improvement work as supporting services
- Public visual identity: typographic wordmark using the exact approved business name

The supplied review corpus supports presenting these service categories:

- Roof repair
- Roof replacement
- Shingle and metal roofing
- Gutters and soffit work
- Siding
- Exterior improvements including decks, patios, fencing, stairs, and concrete work
- Interior remodeling and renovations as a secondary capability

Service wording must not promise a particular material, workflow, time frame, price, availability, or outcome beyond what the public facts and review corpus support.

## Explicit Public-Content Exclusions

The first release must not publicly claim or imply any of the following without later owner confirmation:

- Emergency roofing availability
- Emergency tarping
- Dedicated storm-response service
- After-hours response
- Same-day service
- Free inspections or estimates
- Contractor license or registration number
- Insurance or bonding status
- Manufacturer certifications or authorized-contractor relationships
- Workmanship or manufacturer warranties
- Financing
- Insurance-claim handling or adjuster coordination
- Commercial roofing as a distinct offered program
- Years in business
- Payment methods or deposit policies
- Specific cities beyond the approved service-area phrase
- Email, SMS, booking, scheduling, CRM, or form delivery

Emergency roofing and tarping remain private owner-review candidates. They must not be rendered into public bundles, metadata, structured data, navigation, or calls to action.

The exact street address remains private. Public components and metadata may say only "Hillside, New Jersey."

## Information Architecture

The first release contains six public routes.

### Home (`/`)

- Cinematic roofline hero with the approved headline "Protection, Restored."
- Primary action: click-to-call `(973) 392-7680`
- 5.0/27 Google review signal, clearly presented as a rating rather than an internally calculated statistic
- Roofing service pathways
- Supporting exterior and improvement work
- Documentary Facebook-image sequence
- Selected customer-review excerpts
- Hours, service area, and final phone action

### Roofing (`/roofing`)

- Roof repair
- Roof replacement
- Shingle and metal roofing
- Gutter and soffit work
- Plain-language decision guidance without diagnosing a visitor's roof or promising an inspection outcome
- Click-to-call action

### Exterior & Improvements (`/improvements`)

- Siding
- Decks, patios, fencing, stairs, and concrete work
- Interior renovation presented as secondary to exterior work
- Images and reviews tied only to categories supported by their source context
- Click-to-call action

### Our Work (`/work`)

- Company-published Facebook photos in a documentary reel and responsive grid
- Neutral captions when project, town, material, date, or outcome is not confirmed
- No before/after claim unless the relationship between the two images is verified
- No implication that a pictured property belongs to a named reviewer

### Reviews (`/reviews`)

- Selected excerpts from the repository source record at `docs/content-sources/google-reviews-2026-08-01.md`
- Reviewer names; captured relative date labels remain provenance only and are not rendered because they become stale
- Exact meaning preserved; excerpts may remove repetition but may not intensify claims
- No aggregate sub-ratings, invented review categories, or claims that every reviewer used a roofing service

### Contact (`/contact`)

- Click-to-call phone number
- Confirmed business hours
- Hillside, New Jersey
- Hillside and nearby North Jersey communities
- No transmitting form, fake message field, fake success state, appointment picker, or email link

Unknown routes render a branded not-found page with navigation and the call action.

## Visual System

The approved direction is "Stormline Cinema."

### Palette

- Graphite near-black for the primary canvas
- Warm mineral white for text and light sections
- Weathered steel gray for supporting surfaces
- One restrained copper-orange accent for call actions, active states, and key rules

Contrast must meet WCAG AA for normal text and interactive controls. Accent colors may not be used for low-contrast paragraph text.

### Typography

- Tall architectural display type for major headings
- Highly readable modern sans serif for body copy, navigation, hours, captions, and controls
- A typeset wordmark rather than a temporary badge or icon logo
- No decorative eyebrow or pill above the main hero heading

Fonts must be packaged or loaded in a way that leaves a controlled fallback and does not cause layout collapse when a font fails.

### Layout

- First viewport led by one strong company roof image and the headline "PROTECTION, RESTORED."
- Large editorial compositions instead of repetitive card grids
- Alternating dark and mineral-light passages connected by line work and image crops
- Documentary imagery should retain useful roof and construction detail rather than being buried beneath opaque overlays
- Mobile layouts preserve the same hierarchy instead of collapsing into an unrelated generic stack

## Motion System

Motion supports the roof and weather narrative without blocking content.

- Slow hero-image drift and shadow transition
- Fine chalk-line traces between major sections
- Masked reveals that resemble material sheets sliding into place
- Weather-to-shelter transition between the hero and service content
- Horizontal documentary work reel on desktop, swipe-friendly rail on mobile
- Deliberate review transitions with manual controls and no frantic autoplay
- Clear hover and focus feedback for navigation and call actions

Use CSS transforms and one focused animation library rather than WebGL. All core content, navigation, links, and controls work before motion initializes.

When `prefers-reduced-motion: reduce` is enabled, disable continuous drift, parallax, smooth-scrolling effects, and automatic review movement. Replace masked motion with immediate, stable end states.

## Media Governance

The first version must use actual images from the company's linked Facebook page:

`https://www.facebook.com/p/Many-Construction-improvements-LLC-100063645694303/`

Automated access to the page was blocked during discovery. Media acquisition may use a browser-assisted pass or owner-supplied local downloads, but final visual sign-off is blocked until the selected Facebook images are present locally and verified in the rendered site.

Media acquisition and manifest population are the first implementation gate. Layout implementation may begin only after enough approved Facebook images exist to cover the hero, work reel, and required responsive crops; this prevents the final design from being shaped around unavailable or misclassified media.

Maintain a media manifest with one entry per image:

- Stable media ID
- Local filename
- Facebook source URL or source note
- Intended route and section
- Known category, if any
- Project context status: confirmed or unknown
- Authenticity status: company-published
- Rights status: supplied/approved for this build by the user
- Caption
- Alt text
- Desktop and mobile crop intent

If project context is unknown, use neutral captions such as "Roofing and exterior work shared by Many Construction And Improvements." Do not invent a location, material, date, customer, scope, or result.

Missing media must fail gracefully. The layout may substitute a branded non-photographic texture or omit the media slot; it must not show broken-image chrome or substitute a fake project photograph.

## Application Architecture

Use React, TypeScript, and Vite as a static, deployment-friendly application.

Use a static-generation step that emits fully rendered HTML for every public route. The build output must contain:

- `dist/index.html`
- `dist/roofing/index.html`
- `dist/improvements/index.html`
- `dist/work/index.html`
- `dist/reviews/index.html`
- `dist/contact/index.html`
- `dist/404.html`

Each generated route document must contain its route-specific heading, core content, navigation, and call link before client hydration. Known direct routes therefore work on a static host that serves directory indexes without relying on a rewrite rule or JavaScript. `dist/404.html` provides the branded unknown-route state with navigation and a phone link even when JavaScript is unavailable.

All asset, navigation, canonical, and structured-data URLs flow through a single configurable public-base-path helper. Verification must cover both root hosting and a non-root base-path build. A future host may add a catch-all rewrite for client-side navigation, but the first release cannot depend on one for its six known routes.

### Source boundaries

- `src/data/public-business.ts`: approved public facts only
- `src/data/public-services.ts`: public service categories and copy
- `src/data/public-reviews.ts`: selected review records derived from `docs/content-sources/google-reviews-2026-08-01.md`, including snapshot provenance
- `src/data/media-manifest.ts`: governed Facebook-image records
- `owner-review/`: excluded candidate facts and follow-up questions; never imported by public source code
- `src/components/`: focused, reusable presentation and interaction units
- `src/pages/`: route compositions
- `src/styles/`: tokens, global layout, typography, and motion rules

Public code must not import from `owner-review/`. Generate a content denylist from every explicit exclusion in this specification. A build-time content-boundary test scans public source plus built HTML, JavaScript, JSON, metadata, and structured-data artifacts and fails if excluded emergency, tarping, financing, insurance, warranty, bracketed-placeholder, or other candidate language leaks into the release.

### Core component families

- `SiteHeader`: desktop navigation, compact mobile navigation, wordmark, and call action
- `CallAction`: consistent `tel:+19733927680` behavior and accessible labeling
- `CinematicHero`: image, headline, review signal, and motion-safe first viewport
- `ServicePathways`: editorial service navigation without a generic equal-card grid
- `WorkReel`: responsive Facebook-media rail with keyboard-operable controls
- `ReviewRail`: selected review excerpts with manual controls and stable reduced-motion behavior
- `HoursPanel`: canonical hours rendered from structured data
- `SiteFooter`: location, hours summary, route links, and call action
- `MediaFrame`: governed image rendering, crop behavior, alt text, and missing-file fallback

Each component consumes typed data and does not duplicate business facts in JSX.

### Data flow

Approved structured data feeds route compositions and reusable components. Route components select and order data; leaf components render it. No browser persistence, network form submission, analytics endpoint, or external operational integration is part of this release.

## Interaction and Failure Handling

- Phone actions use `tel:+19733927680` and remain usable without JavaScript
- Navigation supports keyboard use, visible focus, escape-to-close on mobile, and focus return
- Work and review rails expose buttons with accessible names and do not trap horizontal scrolling
- Invalid route visits render the branded not-found experience
- Known route documents contain route content and the phone action before hydration; `404.html` contains the core not-found content before hydration
- Missing images render the designed fallback or collapse their slot
- Animation-library failure leaves content visible in its final position
- Font failure uses defined fallbacks without clipped headings
- JavaScript failure still leaves crawlable route content in the generated static output where supported by the chosen build configuration

## Accessibility and Performance

- Semantic landmarks and heading order on every route
- Skip link and visible focus states
- Keyboard-operable navigation and carousel controls
- Informative alt text for documentary images; empty alt for purely decorative texture
- No required information conveyed by color or motion alone
- Minimum 44-pixel touch targets for primary mobile actions
- Responsive images with explicit dimensions to limit layout shift
- Lazy loading below the fold; hero asset prioritized
- Motion limited to transform and opacity where practical
- Mobile sticky call control must not cover content or focused controls
- Usable at 200% zoom and down to 320 CSS pixels wide

## SEO and Metadata

- Unique title and description for each public route
- Canonical URL helper ready for a future confirmed production domain
- Descriptive Open Graph fallback without unverified claims
- Sitemap and robots output only after a real production base URL is configured
- LocalBusiness structured data may include the approved name, phone, hours, and Hillside locality, but not the private street address, license, price range, email, emergency availability, or unsupported service areas
- Review structured data is omitted unless implementation can meet Google's current source and self-serving-review eligibility rules; visual review presentation does not depend on schema

## Verification Plan

### Automated

- TypeScript checking
- Linting
- Production build
- Static-output assertion for all six route HTML files and `404.html`
- Pre-hydration HTML assertions for route headings, navigation, and `tel:+19733927680`
- Route render smoke tests
- Public content-boundary test across public source and every textual production artifact
- Tests for canonical hours, phone link, and all six routes
- Component tests for mobile navigation, review controls, work-reel controls, and missing-image fallback
- Internal-link crawl against the production build

### Browser verification

- Home and every direct route at desktop, tablet, and 320-pixel mobile widths
- Phone action URL and accessible label
- Mobile navigation open, close, escape, link selection, and focus return
- Work-reel pointer, touch, and keyboard behavior
- Review controls and reduced-motion state
- 200% zoom
- No horizontal document overflow after lazy images settle
- Missing-image fallback
- Font loading and fallback behavior
- Console and network errors
- Image crop quality and text contrast over every selected Facebook asset
- Final visual comparison against the approved Stormline Cinema concept

Browser verification should cover Chromium first and include at least one Safari/WebKit-equivalent pass if the available local tooling supports it.

## Release Boundary and Acceptance Criteria

The first version is accepted when:

1. All six routes and the not-found state render directly from a production build.
2. Every route's generated HTML contains route-specific content, navigation, and the phone action before client hydration.
3. Every conversion action is a functioning call link to the approved phone number.
4. No form, email, SMS, scheduling, fake confirmation, or unsupported operational promise appears.
5. Emergency, tarping, financing, insurance, warranty, license, and other excluded claims are absent from public source and built output.
6. The confirmed name, location wording, service area, hours, rating, and review count are consistent everywhere.
7. Actual company Facebook images are present, visually polished, and governed by the media manifest.
8. Unknown project context is not invented in captions, alt text, metadata, or surrounding copy.
9. Desktop and mobile compositions match the approved Stormline Cinema direction.
10. Keyboard, reduced-motion, zoom, overflow, direct-route, console, link, and image-settling checks pass.
11. A production build completes without errors.

Deployment is not included until the user selects or authorizes a hosting destination and a real production domain/base URL is known.

## Owner Follow-Up Register

Keep the following questions in the non-public `owner-review/` area for a future confirmation pass:

- Emergency roof repair availability
- Emergency tarping availability
- Storm-response scope
- After-hours availability
- Public email and future delivery provider
- Inspection and estimate pricing
- Exact roofing systems and manufacturers
- Commercial roofing scope
- License or registration details
- Insurance and bonding language
- Warranty language
- Financing
- Additional service towns
- Project-specific Facebook photo details

None of these follow-up items blocks the truthful phone-first first version except project-media acquisition, which is required before visual sign-off.
