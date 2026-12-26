# SEO and metadata reference

## Per page (all required)
```html
<title>Unique Page Topic | Brand</title>            <!-- 30 to 60 chars -->
<meta name="description" content="Unique summary, 120 to 160 chars.">
<link rel="canonical" href="https://example.com/this-page">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/this-page">
<meta property="og:image" content="https://example.com/og/this-page.png"> <!-- 1200x630 -->
<meta property="og:image:alt" content="...">
<meta name="twitter:card" content="summary_large_image">
<meta name="viewport" content="width=device-width, initial-scale=1">
<html lang="en">
```
- Exactly one `<h1>`, matching the page intent, no skipped heading levels.
- Alt text on every `<img>`: descriptive and short; `alt=""` for decorative.
- Noindex for thank-you, admin, and search result pages.

## Site-wide files
- `/sitemap.xml`: all indexable canonical URLs, absolute, with `lastmod`.
- `/robots.txt`:
```
User-agent: *
Allow: /
Disallow: /admin/
Sitemap: https://example.com/sitemap.xml
```
- Favicon set: `favicon.ico`, `icon.svg`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `site.webmanifest`, `theme-color`.
- 404 returns real status 404 (not a soft 404). Redirect old URLs with 301.

## Structured data (JSON-LD, real data only)
Use the most specific type: `LocalBusiness` subtype (e.g. `Restaurant`, `Dentist`) or `Organization`, with `name`, `url`, `logo`, `image`, `telephone`, `address` (`PostalAddress`), `openingHoursSpecification`, `sameAs`, `geo`. Add `WebSite`, `BreadcrumbList`, and per-page types (`Article`, `Product`, `FAQPage` only if visible on page). Validate with Google Rich Results Test and Schema.org validator. Never fake ratings or reviews.

## Internal linking
Descriptive anchor text (no "click here"), hub and spoke linking, breadcrumbs, footer links to every key and legal page, no orphan pages, no broken links.
