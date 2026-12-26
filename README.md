# professional-web-engineer

An agent skill that makes a coding agent build websites the way a professional engineer does, not like a vibe-coded template. It combines a full software engineering process (requirements, design, coding standards, testing, configuration and release management) with real-world web craft: intentional design, real icons and fonts, signature motion, SEO, server-side rendering, security, legal pages, performance, and a verified release audit.

Install it once, and your coding agent follows the same disciplined workflow on every project.

## Why this exists
Agents often jump straight to code and produce generic sites: three equal columns, purple gradients, emoji icons, placeholder fonts, no legal pages, missing 404, no sitemap, console errors, and shipped source maps. This skill replaces that with a phased process, concrete deliverables, hard bans, and automated checks. It never guesses: unknown facts become open questions.

## Quick install (one command)

Windows (PowerShell):
```
git clone https://github.com/daraoje79-cmd/professional-web-engineer "$HOME\.gemini\config\skills\professional-web-engineer"
```
macOS / Linux:
```
git clone https://github.com/daraoje79-cmd/professional-web-engineer ~/.claude/skills/professional-web-engineer
```
Change the target folder to wherever your agent loads skills. Update later with `git pull`.

## Manual install
Copy this folder into your agent's skills directory, keeping `SKILL.md` at the folder root:

- Antigravity: `~/.gemini/config/skills/professional-web-engineer/` (or a workspace `.agents/skills/`)
- Claude Code: `~/.claude/skills/professional-web-engineer/`
- Other agents: place it where the agent loads skills, or paste `SKILL.md` into its rules file and keep `references/`, `templates/`, and `scripts/` beside it.

## Use
Start a project with: "Use the professional-web-engineer skill to build <your site>."
Before finishing, the agent runs the audit scripts and completes the release checklist.

## The process

| Phase | What happens | Deliverable |
|---|---|---|
| 0 Intake | Agent asks for business, brand, domain, pages, legal facts | `docs/brief.md` |
| 1 Research | Competitors, current docs, domain rules, stack choice | `docs/research.md` |
| 2 Requirements | Elicit, analyze, specify, validate, manage. Five requirement types with IDs and measurable acceptance criteria | `docs/requirements.md` |
| 3 Design | Architectural, high-level, detailed design. Five UI principles. Design tokens, layouts, effects | `docs/design.md`, ADRs |
| 4 Setup and SCM | Git, branching, Conventional Commits, CI | repo, `ci.yml` |
| 5 Build | Coding standards, SSR, accessibility, routing, 404, legal pages | code |
| 6 SEO | Titles, descriptions, canonicals, sitemap, robots, schema, share images | metadata |
| 7 Security | Headers, CSP, validation, secrets, dependency audit, no prod source maps | hardened build |
| 8 Performance | Bundle budgets, images, fonts, Core Web Vitals | budgets met |
| 9 Test | Test plan, unit to acceptance, automation, defect tracking | `docs/test-plan.md`, green CI |
| 10 Release | Version, changelog, rollback plan, smoke test, monitoring | tagged release |
| 11 Maintain | Change requests, impact analysis, dependency updates | change log |

### Requirements engineering
Five stages: elicitation, analysis, specification, validation, management. Requirement types: business, user, functional, non-functional, domain. Every requirement has an ID, priority, and testable criterion, and is traced to design, code, and tests.

### Software design
Three levels (architectural, high-level, detailed), six objectives (correctness, completeness, efficiency, flexibility, consistency, maintainability), and five UI principles (structure, simplicity, visibility, feedback, tolerance).

### Coding standards
Indentation, inline comments, limited globals, structured programming, naming conventions, error handling conventions, line length, spacing, short functions, meaningful error messages.

### Testing
Seven-step test process, the testing pyramid (unit, integration, system, acceptance), test planning with exit criteria, automation (regression, smoke, load), and a defect life cycle (New, Assigned, Open, Fixed, Retest, Verified, Closed, plus Reopened, Deferred, Rejected).

### Configuration and release management
Git workflow, change management (corrective, adaptive, perfective, preventive), build management, CI/CD, semantic versioning (major, minor, patch, emergency), rollback planning, post-release monitoring.

### Web craft
Signature effects (glass shatter, silk page, flashlight, pour scroll, pond ripple, photo trail, sunset scroll, follow text, book flip, liquid glass), real SVG icons, real self-hosted fonts, no purple gradients, no emoji icons, no em dashes, varied layouts instead of stacked identical sections.

## Contents
```
SKILL.md                      the phased workflow the agent follows
references/
  requirements.md             requirements engineering
  software-design.md          design levels, objectives, UI principles
  design.md                   visual design rules and anti-patterns
  effects.md                  signature motion effects catalogue
  coding-standards.md         coding standards and guidelines
  engineering.md              stack, performance budget, build, accessibility
  seo.md                      metadata, sitemap, robots, schema
  security.md                 headers, CSP, application security
  legal.md                    privacy, terms, cookies, accessibility pages
  testing.md                  test process, levels, automation, defects
  scm-release.md              Git, change, build, CI/CD, release
  release-checklist.md        final verification list
templates/
  srs.md                      requirements specification
  test-plan.md                test plan and test cases
  defect-report.md            defect report
  change-request.md           change request
  ci.yml                      GitHub Actions starter
scripts/
  audit.mjs                   audits a running site (Node 18+, no dependencies)
  check-project.mjs           checks process artifacts exist in a project
```

## Scripts
```
node scripts/audit.mjs https://your-site.com
node scripts/check-project.mjs path/to/project
```
`audit.mjs` checks robots.txt, sitemap.xml, 404 status, titles, descriptions, canonicals, one h1, alt text, share images, JSON-LD, em dashes, lorem ipsum, purple gradients, emoji, oversized bundles, and publicly served source maps. `check-project.mjs` checks README, `.gitignore`, git, docs, test plan, changelog, CI, tests, legal pages, and npm scripts.

Neither script replaces human judgment. Console errors, Lighthouse, axe, and legal review are verified separately.

## Credits and sources
The requirements, design, coding, testing, and SCM phases are adapted from the SEN102/212 Software Engineering Process course material (Department of Software Engineering, Obafemi Awolowo University). The web craft, SEO, security, and performance guidance is original to this skill.

## Contributing
Issues and pull requests are welcome. Keep rules specific and testable, avoid em dashes, and never add guidance that encourages guessing.

## License
MIT
