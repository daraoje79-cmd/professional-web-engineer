---
name: professional-web-engineer
description: Makes a coding agent build websites like a professional engineer, not a vibe-coded template. Runs a full software engineering process (requirements, design, coding standards, testing, configuration and release management) plus research, design direction, real icons and fonts, signature motion effects, SEO, SSR, security, legal pages, and performance, ending in a verified release audit. Use before starting any website, web app, landing page, or redesign, and again before declaring it finished. Do not use for native mobile apps or pure backend APIs.
---

# Professional Web Engineer

Follow the phases in order. Do not skip a phase. Do not guess: when a fact is unknown (business name, address, domain, legal entity, pricing, copy, brand colors), ask the user or record it as an open question in `docs/requirements.md` and `TODO.md`. Never invent testimonials, statistics, addresses, awards, logos, or legal claims.

The process is based on the classic software engineering life cycle: requirements engineering, software design, coding, testing, and software configuration management (SCM). Every phase has a deliverable. A phase is done only when its deliverable exists and its definition of done is met.

| Phase | Deliverable | Reference |
|---|---|---|
| 0 Intake | `docs/brief.md` | below |
| 1 Research | `docs/research.md` | below |
| 2 Requirements | `docs/requirements.md` (SRS) | `references/requirements.md`, `templates/srs.md` |
| 3 Design | `docs/design.md`, mockups, ADRs | `references/software-design.md`, `references/design.md`, `references/effects.md` |
| 4 Setup and SCM | Git repo, branching, CI | `references/scm-release.md`, `templates/ci.yml` |
| 5 Build | Code, content, legal pages | `references/coding-standards.md`, `references/engineering.md`, `references/legal.md` |
| 6 SEO and sharing | Metadata, sitemap, schema | `references/seo.md` |
| 7 Security | Headers, validation, audit | `references/security.md` |
| 8 Performance | Budgets met | `references/engineering.md` |
| 9 Test | `docs/test-plan.md`, passing suites, defect log | `references/testing.md`, `templates/test-plan.md`, `templates/defect-report.md` |
| 10 Release | Tagged release, changelog, rollback plan | `references/scm-release.md`, `references/release-checklist.md` |
| 11 Maintain | Change control, dependency updates | `references/scm-release.md`, `templates/change-request.md` |

## Phase 0: Intake (ask before coding)
Collect, and write into `docs/brief.md`:
1. Business or product, audience, goal of the site, primary action (call, buy, book, sign up).
2. Brand: name, logo, colors, tone, existing fonts. If none, say so and propose a direction for approval.
3. Production domain, hosting target, country and regions served (drives privacy law: GDPR, UK GDPR, CCPA, NDPR, and so on).
4. Page list, languages, integrations (analytics, forms, payments, CMS).
5. Business facts for schema and legal pages: legal name, address, phone, email, opening hours, social profiles.
6. Stakeholders, decision maker, deadline, budget, constraints.

## Phase 1: Research
- Study 3 to 5 real competitors or best-in-class sites in the same field. Record what works and what to avoid in `docs/research.md`.
- Verify framework, library, and API usage against current official docs. Do not rely on memory for versions or APIs.
- Check domain rules that apply to the business (payments, health, education, finance, children's data).
- Pick the stack deliberately (see `references/engineering.md`). Prefer server-side rendering or static generation.

## Phase 2: Requirements engineering (see `references/requirements.md`)
Run the five stages: elicitation, analysis, specification, validation, management. Produce `docs/requirements.md` from `templates/srs.md`.
- Separate business, user, functional, non-functional, and domain requirements. Give each an ID, a priority (MoSCoW), and a measurable acceptance criterion.
- Replace vague words ("fast", "user-friendly", "modern") with testable numbers or behaviors.
- Analyze for conflicts, duplicates, gaps, risk, cost-benefit, and feasibility. Include error, empty, and offline states.
- Validate with the user: show the requirements and a mockup, get explicit confirmation of scope (what the site will and will not do). Derive test cases from requirements.
- From here on, changes to requirements go through change control (`templates/change-request.md`).

## Phase 3: Design (see `references/software-design.md`, `references/design.md`, `references/effects.md`)
Software design in three levels, documented in `docs/design.md`: architectural (structure, stack, hosting, data), high-level (modules, routes, components, interactions), detailed (data structures, algorithms, interfaces, validation, errors). Record major decisions as ADRs. Check the six design objectives: correctness, completeness, efficiency, flexibility, consistency, maintainability. Review the design before writing code. Keep a traceability matrix from requirement to design element.

UI and visual design:
- Apply the five UI principles: structure, simplicity, visibility, feedback, tolerance.
- Produce a design brief: one concept sentence, type pairing, palette with named roles, spacing scale, radius and shadow rules, motion language, imagery direction.
- Define design tokens (CSS variables) first. No hardcoded colors or sizes in components.
- Every page needs its own layout intent. Banned: a stack of identical sections, three equal cards in a row as the default answer, centered hero plus 3 feature columns plus CTA band on every page.
- Choose 1 or 2 signature motion effects from `references/effects.md` that suit the brand. Do not use all of them. Always honor `prefers-reduced-motion`.
- Banned look: purple or indigo to pink gradients, glowing blobs, gradient text, emoji used as icons, lorem ipsum, fake or placeholder fonts, em dashes in copy.
- Icons: a real SVG icon set (Lucide, Phosphor, Heroicons, Tabler) or custom SVG. Never emoji.
- Fonts: real licensed or open fonts (Google Fonts, Fontsource, Bunny Fonts), self-hosted with `font-display: swap` and a preload for the main face.
- Imagery: real photos, illustrations, or product shots provided by the user or properly licensed, optimized (AVIF/WebP), sized, with `width` and `height`. If none exist, ask, and design with typography and shape instead of fake stock.

## Phase 4: Project setup and configuration management (see `references/scm-release.md`)
- `git init`, `.gitignore`, `README.md`, `.nvmrc`, `.env.example`. Never commit secrets.
- `main` is always deployable. Work on short-lived branches, merge by pull request with review and passing CI. Conventional Commits.
- Add CI from `templates/ci.yml`: install, lint, type check, test, build, audit.
- Create `CHANGELOG.md`. Version with semantic versioning.

## Phase 5: Build (see `references/coding-standards.md`, `references/engineering.md`)
- Follow the coding standards: consistent indentation (formatter), meaningful inline comments, limited globals, structured modular code, one naming convention, one error handling strategy, short single-purpose functions, meaningful error messages.
- Server-side rendering or static generation so content is in the initial HTML.
- Semantic HTML landmarks, one clear `<h1>` per page, logical heading order. WCAG 2.2 AA, visible focus, keyboard operable, labels, skip link, alt text.
- Every page has its own clean, lowercase, hyphenated URL. Custom domain configured with HTTPS and one canonical host (document DNS records in `docs/deploy.md`). Branded 404 (real 404 status) and 500 pages. Breadcrumbs with `BreadcrumbList` JSON-LD. Internal links so no page is orphaned.
- Required pages: Home, core content pages, Contact, Privacy Policy, Terms and Conditions, Cookie Policy (when cookies or trackers are used), Accessibility statement, 404. Add Refund and Shipping policies for stores. See `references/legal.md`. Legal text must be tailored to the real business and flagged for review by a qualified lawyer.
- Commit small and often, each commit mapped to a requirement ID or change request.
- No dead code, no commented-out code, no stray console logs.

## Phase 6: SEO and sharing (see `references/seo.md`)
Per page: unique `<title>`, unique meta description (about 150 to 160 characters), canonical tag, one `<h1>`, Open Graph and Twitter tags with a real share image (1200x630), alt text on every meaningful image (empty `alt=""` for decorative). Site-wide: `sitemap.xml`, `robots.txt` (with sitemap line), favicon set plus web manifest, LocalBusiness or Organization JSON-LD with real data.

## Phase 7: Security (see `references/security.md`)
Security headers, CSP, HTTPS and HSTS, validated and sanitized input, CSRF and rate limiting on forms, no secrets in client code, dependency audit, no production source maps.

## Phase 8: Performance (see `references/engineering.md`)
Code split, shrink every large JS bundle, lazy load below the fold, optimize images and fonts. Core Web Vitals targets: LCP under 2.5s, INP under 200ms, CLS under 0.1.

## Phase 9: Testing (see `references/testing.md`)
Follow the testing process: requirement analysis, test planning, test case design, environment setup, execution, defect reporting, closure.
1. Write `docs/test-plan.md` from `templates/test-plan.md` (objectives, scope, strategy, environment, resources, schedule, risks, exit criteria).
2. Cover all four levels along the pyramid: many unit tests, fewer integration, fewer system (functional, performance, security, usability, stress), and acceptance (UAT with the user, alpha then beta where possible).
3. Automate regression, smoke, and repetitive tests and run them in CI.
4. Log every defect with `templates/defect-report.md` (severity, priority, steps to reproduce, expected and actual result) and drive it through its life cycle to Closed.
5. In a real browser, fix every console error and warning. Check mobile, tablet, desktop.
6. Run `node <skill>/scripts/audit.mjs <base-url>` against the running production build and fix every failure.
7. Run Lighthouse (aim for 90+ in all four categories), axe accessibility checks, `npm audit`, and a header check.

## Phase 10: Release (see `references/scm-release.md`, `references/release-checklist.md`)
Plan the release, prepare the build in CI, test, deploy, monitor, maintain. Tag the version, update `CHANGELOG.md`, write the rollback plan in `docs/deploy.md`, run a smoke test after deploy, watch error tracking. Run `node <skill>/scripts/check-project.mjs .` to confirm the process artifacts exist. Complete the release checklist, ticking only items you actually verified. Report anything unverified honestly.

## Phase 11: Maintain
Every change is a change request: submit, evaluate impact, approve, implement, test, document. Classify as corrective, adaptive, perfective, or preventive. Keep dependencies current (Dependabot or Renovate), monitor errors and uptime, review legal pages when the business or law changes, keep requirements, design, and tests in sync with the code (traceability).

## Writing rules for all copy and code comments
- No em dashes. Use commas, periods, colons, or parentheses.
- Write specific, human copy based on the brief. No filler like "elevate your experience", "seamless", "cutting-edge", "unlock".
- When unsure, ask. When something cannot be verified, say so.
