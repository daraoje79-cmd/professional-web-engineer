---
name: professional-web-engineer
description: Makes a coding agent build websites like a professional engineer, not a vibe-coded template. Covers research, design direction, real icons and fonts, signature motion effects, SEO, SSR, security, legal pages, performance, testing, and a release audit. Use before starting any website, web app, landing page, or redesign, and again before declaring it finished. Do not use for native mobile apps or pure backend APIs.
---

# Professional Web Engineer

Follow these phases in order. Do not skip a phase. Do not guess: when a fact is unknown (business name, address, domain, legal entity, pricing, copy, brand colors), ask the user or mark it clearly as a placeholder in a `TODO.md`. Never invent testimonials, statistics, addresses, awards, logos, or legal claims.

## Phase 0: Intake (ask before coding)
Collect, and write into `docs/brief.md`:
1. Business or product, audience, goal of the site, primary action (call, buy, book, sign up).
2. Brand: name, logo, colors, tone, existing fonts. If none, say so and propose a direction for approval.
3. Production domain, hosting target, country/regions served (drives privacy law: GDPR, UK GDPR, CCPA, NDPR, etc.).
4. Page list, languages, integrations (analytics, forms, payments, CMS).
5. Business facts for schema and legal pages: legal name, address, phone, email, opening hours, social profiles.

## Phase 1: Research
- Study 3 to 5 real competitors or best-in-class sites in the same field. Record what works and what to avoid in `docs/research.md`.
- Verify framework, library, and API usage against current official docs. Do not rely on memory for versions or APIs.
- Pick the stack deliberately (see `references/engineering.md`). Prefer server-side rendering or static generation.

## Phase 2: Design direction (see `references/design.md`)
- Produce a design brief: one concept sentence, type pairing, a palette with named roles, spacing scale, radius and shadow rules, motion language, and imagery direction.
- Define design tokens (CSS variables) first. No hardcoded colors or sizes in components.
- Every page needs its own layout intent. Banned: a stack of identical sections, three equal cards in a row as the default answer, centered hero plus 3 feature columns plus CTA band on every page.
- Choose 1 or 2 signature motion effects from `references/effects.md` that suit the brand. Do not use all of them. Always honor `prefers-reduced-motion`.
- Banned look: purple or indigo to pink gradients, glowing blobs, generic gradient text, emoji used as icons, stock "lorem ipsum", fake or placeholder fonts, em dashes in copy.
- Icons: real SVG icon set (Lucide, Phosphor, Heroicons, Tabler) or custom SVG. Never emoji.
- Fonts: real licensed or open fonts (Google Fonts, Fontsource, Bunny Fonts), self-hosted with `font-display: swap` and preload for the main face. Never fake, faux-bold, or system-fallback-only design.
- Imagery: real photos, illustrations, or product shots provided by the user, or properly licensed. Optimized (AVIF/WebP), sized, with `width`/`height`. If none exist, ask, and design with typography and shape instead of fake stock.

## Phase 3: Information architecture and routing
- Every page has its own clean, lowercase, hyphenated URL. No hash-only routing for content.
- Custom production domain configured (DNS records, HTTPS, www/non-www redirect to one canonical host, HTTP to HTTPS redirect). Document the exact DNS records needed in `docs/deploy.md`.
- A real 404 page (returns HTTP 404, branded, with search or links home) and a 500 page.
- Breadcrumbs on every page deeper than home, with `BreadcrumbList` JSON-LD.
- Internal links: nav, footer, and contextual links so every page is reachable in 3 clicks and none are orphaned.
- Required pages: Home, core content pages, Contact, Privacy Policy, Terms and Conditions, Cookie Policy (when cookies or trackers are used), Accessibility statement, 404. Add Refund/Shipping policies for stores. See `references/legal.md`. Legal text must be tailored to the real business, flagged for review by a qualified lawyer, never invented facts.

## Phase 4: Build (see `references/engineering.md`)
- Server-side rendering or static generation so content is in the initial HTML.
- Semantic HTML landmarks, one clear `<h1>` per page, logical heading order.
- Accessible by default: WCAG 2.2 AA contrast, visible focus, keyboard operable, labels, skip link, alt text.
- Small, typed, tested components. No dead code, no leftover console logs, no TODO left in shipped code.

## Phase 5: SEO and sharing (see `references/seo.md`)
Per page: unique `<title>`, unique meta description (about 150 to 160 chars), canonical tag, one `<h1>`, Open Graph and Twitter tags with a real share image (1200x630), alt text on every meaningful image (empty `alt=""` for decorative). Site-wide: `sitemap.xml`, `robots.txt` (with sitemap line), favicon set plus web manifest, LocalBusiness or Organization JSON-LD with real data.

## Phase 6: Security (see `references/security.md`)
Security headers, CSP, HTTPS and HSTS, validated and sanitized input, CSRF and rate limiting on forms, no secrets in client code, dependency audit, no production source maps.

## Phase 7: Performance (see `references/engineering.md`)
Code split, shrink every large JS bundle, lazy load below the fold, optimize images and fonts, Core Web Vitals targets: LCP under 2.5s, INP under 200ms, CLS under 0.1.

## Phase 8: Verify (mandatory, never claim done without evidence)
1. Run the project build, lint, type check, and tests. All must pass.
2. Open the site in a real browser. Fix every console error and warning. Check mobile, tablet, desktop.
3. Run `node <skill>/scripts/audit.mjs <base-url>` against the running production build. Fix every failure.
4. Run Lighthouse (performance, accessibility, best practices, SEO) and aim for 90+. Run an accessibility check (axe).
5. Run `npm audit` (or equivalent) and a header check.
6. Complete `references/release-checklist.md`, ticking only items you actually verified. Report anything unverified honestly.

## Phase 9: Maintain
Add `README.md` (setup, scripts, env vars, deploy), `docs/deploy.md`, CI running build, lint, tests, and audit, dependency update policy (Dependabot or Renovate), error monitoring suggestion, and a changelog.

## Writing rules for all copy and code comments
- No em dashes. Use commas, periods, colons, or parentheses.
- Write specific, human copy based on the brief. No filler like "elevate your experience", "seamless", "cutting-edge", "unlock".
- When unsure, ask. When something cannot be verified, say so.
