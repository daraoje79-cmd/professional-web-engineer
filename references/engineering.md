# Engineering reference

## Stack choice
- Content sites and marketing: Astro, Next.js (static or SSR), Nuxt, SvelteKit, or Eleventy. Output must contain real HTML for every route (verify with `curl` and view-source).
- Client-only SPAs are not acceptable for public content pages.
- TypeScript, ESLint, Prettier, strict mode. Pin Node version (`.nvmrc` or `engines`).

## Structure
```
src/ (components, pages or routes, lib, styles/tokens.css)
public/ (favicons, og images, robots.txt if static, fonts)
docs/ (brief.md, research.md, deploy.md)
tests/ (unit, e2e)
.github/workflows/ci.yml
```

## Performance budget
- Initial JS under 170 KB gzipped on any route; no single chunk above 100 KB gzipped without justification.
- Analyze bundles (`vite-bundle-visualizer`, `@next/bundle-analyzer`, `source-map-explorer`). Replace heavy libraries (moment with date-fns or Intl, lodash with native or per-method imports), dynamic `import()` for effects, modals, maps, editors.
- Ship less JS: prefer server components or islands, defer third-party scripts, no unused polyfills.
- Images: AVIF/WebP, responsive `srcset` and `sizes`, `loading="lazy"` below fold, hero image `fetchpriority="high"`, explicit dimensions to avoid CLS.
- Fonts: self-host, subset, `woff2`, preload critical, `font-display: swap`.
- Caching: immutable cache for hashed assets, sensible HTML caching, Brotli or gzip.

## Production build
- `sourcemap: false` (Vite `build.sourcemap`, Next `productionBrowserSourceMaps: false`, webpack `devtool: false`).
- Minify, tree shake, drop `console` and `debugger` in prod.
- Zero console errors or warnings on every page, in a real browser.
- Environment config via env vars, `.env.example` committed.

## Testing
- Unit tests for logic, component tests for key UI, Playwright e2e for main flows (nav, forms, 404, consent).
- Accessibility tests with axe in e2e.
- Link checker over the built site.
- Visual check at 360, 768, 1280, 1920 widths.

## Accessibility minimums
Skip link, landmarks, focus visible, no keyboard traps, form labels and error text linked via `aria-describedby`, color not sole signal, reduced motion, captions for video, zoom to 200 percent without loss.

## Git hygiene
Conventional commits, small PRs, CI required, no committed secrets or build output.
