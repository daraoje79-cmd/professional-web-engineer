# Release checklist (tick only what you verified)

## Process artifacts
- [ ] `docs/requirements.md` approved by the user, IDs and acceptance criteria present
- [ ] `docs/design.md` covers architecture, high-level, and detailed design
- [ ] Traceability matrix links requirements to design, code, and tests
- [ ] `docs/test-plan.md` complete, exit criteria met
- [ ] All defects closed or explicitly deferred with the user's agreement
- [ ] User acceptance signed off
- [ ] Git history clean, Conventional Commits, `main` protected, CI green
- [ ] Version tagged, `CHANGELOG.md` updated, rollback plan in `docs/deploy.md`
- [ ] `node scripts/check-project.mjs .` passes

## Content and pages
- [ ] Every page has its own clean URL
- [ ] Custom domain live over HTTPS, one canonical host, redirects tested
- [ ] Branded 404 returns HTTP 404
- [ ] Privacy Policy, Terms and Conditions, Cookie Policy, Accessibility, Contact exist and are linked in footer
- [ ] No placeholder text, fake data, fake logos, or `[TO CONFIRM]` left (or user informed)
- [ ] No em dashes anywhere in copy

## Design
- [ ] No purple gradients, no emoji icons, real icon set, real fonts
- [ ] Pages have distinct layouts, no repeated 3-column stacks
- [ ] Signature effects work, fall back, and respect reduced motion
- [ ] Responsive at 360, 768, 1280, 1920

## SEO
- [ ] Unique title and meta description per page
- [ ] Canonical tag per page
- [ ] Exactly one h1 per page
- [ ] sitemap.xml and robots.txt (with sitemap line)
- [ ] Server-rendered HTML contains content
- [ ] Favicon set and manifest
- [ ] Breadcrumbs plus BreadcrumbList schema
- [ ] LocalBusiness or Organization schema with real data, validated
- [ ] OG and Twitter share images
- [ ] Alt text on all images
- [ ] Internal links, no orphans, no broken links

## Quality
- [ ] Zero console errors or warnings
- [ ] No production source maps served
- [ ] Largest JS chunk analyzed and reduced, budgets met
- [ ] Lighthouse 90+ on all four categories (mobile)
- [ ] axe: zero serious or critical violations
- [ ] Build, lint, types, tests pass in CI

## Security
- [ ] Security headers and CSP verified
- [ ] Forms validated server-side, rate limited
- [ ] `npm audit` no high or critical, no leaked secrets
- [ ] Consent banner works, trackers blocked before consent
