# Professional Web Engineer

**A free, open source agent skill that teaches your AI coding agent to build websites like a professional software engineer, not like a vibe-coded template.**

A Boxing Day gift to the engineering community from [@daraoje79-cmd](https://github.com/daraoje79-cmd). Free forever under the MIT license. Install it once, use it on every project, share it, and improve it.

---

## Table of contents
1. [What is this skill?](#1-what-is-this-skill)
2. [Why use it? (Vibe coding vs. real engineering)](#2-why-use-it-vibe-coding-vs-real-engineering)
3. [What you need before installing](#3-what-you-need-before-installing)
4. [Install in 2 minutes (all platforms and agents)](#4-install-in-2-minutes-all-platforms-and-agents)
5. [Verify your installation](#5-verify-your-installation)
6. [Beginner walkthrough: build your first site step by step](#6-beginner-walkthrough-build-your-first-site-step-by-step)
7. [Ready-to-copy prompts](#7-ready-to-copy-prompts)
8. [The 12 engineering phases explained](#8-the-12-engineering-phases-explained)
9. [Signature motion effects catalogue](#9-signature-motion-effects-catalogue)
10. [Every command in one place (cheatsheet)](#10-every-command-in-one-place-cheatsheet)
11. [The two automated check scripts (with sample output)](#11-the-two-automated-check-scripts-with-sample-output)
12. [Project templates and CI setup](#12-project-templates-and-ci-setup)
13. [What is inside this repository](#13-what-is-inside-this-repository)
14. [Hard rules the agent must obey](#14-hard-rules-the-agent-must-obey)
15. [Update, uninstall, and troubleshooting](#15-update-uninstall-and-troubleshooting)
16. [Frequently asked questions](#16-frequently-asked-questions)
17. [Sharing, contributing, credits, and license](#17-sharing-contributing-credits-and-license)

---

## 1. What is this skill?

AI coding agents (such as Antigravity, Claude Code, and similar tools) write code quickly, but without structure they jump straight into coding and produce generic sites with missing pages, weak SEO, no tests, and skipped security checks.

This repository is a **skill**: a self-contained folder of phased instructions (`SKILL.md`), deep engineering references (`references/`), ready-to-use document templates (`templates/`), and dependency-free Node.js verification scripts (`scripts/`).

Once installed, your coding agent reads this skill **before** writing code and works through a full software engineering life cycle:

1. **Intake and Research**: interviews you, studies real competitors, checks official documentation.
2. **Requirements Engineering**: separates business, user, functional, non-functional, and domain requirements with measurable acceptance criteria.
3. **Software and UI Design**: plans architectural, high-level, and detailed design plus deliberate visual craft and motion.
4. **Configuration Management (SCM)**: sets up Git, branching, Conventional Commits, and CI from day one.
5. **Engineering Build**: writes clean, accessible, server-rendered code with custom domain docs, clean URLs, legal pages, breadcrumbs, and a real 404.
6. **SEO, Security, and Performance**: unique metadata, schema, sitemap, security headers, CSP, bundle budgets, zero prod source maps.
7. **Testing, Release, and Maintenance**: test plan across all four levels, automated checks, defect tracking, tagged release, rollback plan, and change control.

You do not have to memorize any of this. Install the skill once, point your agent at it, and approve each phase as it goes.

---

## 2. Why use it? (Vibe coding vs. real engineering)

| Typical vibe-coded output | With `professional-web-engineer` |
|---|---|
| Jumps into code with zero questions | Runs Phase 0 Intake (`docs/brief.md`) first |
| Guesses facts and invents fake testimonials or metrics | Never guesses. Unknowns become open questions in `docs/requirements.md` and `TODO.md` |
| Stacked identical sections and 3 equal columns on every page | Varied, purposeful layout intent per page |
| Purple/indigo gradients, glowing blobs, gradient text | Brand-driven palette, neutral ramp, verified WCAG 2.2 AA contrast |
| Emoji used as icons, fake or placeholder fonts | Real SVG icon family (Lucide, Phosphor, Heroicons, Tabler) and real self-hosted fonts |
| Em dashes everywhere in AI-sounding copy | Zero em dashes, specific human copy |
| Forgets Privacy Policy, Terms, Cookie Policy, Accessibility | Builds all required legal and trust pages from real business facts and flags for legal review |
| Missing 404, sitemap.xml, robots.txt, favicon, share images | All required, implemented, and verified |
| Same `<title>` across pages, multiple or zero `<h1>` tags | Unique `<title>`, meta description, canonical tag, and one clear `<h1>` per page |
| Client-side blank HTML shell | Server-side rendering (SSR) or static generation (SSG) |
| Console errors, huge JS bundles, public production source maps | Zero console errors, strict bundle budgets, production source maps removed |
| No tests, no Git hygiene, no release checklist | Test plan, unit-to-acceptance tests, CI, defect log, tagged release, verified checklist |

---

## 3. What you need before installing

You only need two free tools on your computer:

1. **An AI coding agent** that supports skills or custom instruction files (for example Antigravity, Claude Code, or any editor agent with a rules file).
2. **Git** to download and update the skill.

Optional (needed to run the two audit scripts and build most web apps):
3. **Node.js 18 or newer**.

### How to open a terminal (for beginners)
- **Windows:** Press the `Windows` key, type `PowerShell`, and press `Enter`.
- **macOS:** Press `Command + Space`, type `Terminal`, and press `Enter`.
- **Linux:** Open your Terminal app (often `Ctrl + Alt + T`).

### Check that Git and Node.js are installed
Paste these two commands into your terminal and press `Enter`:

```bash
git --version
node --version
```

- If you see version numbers (for example `git version 2.47.0` and `v20.18.0`), you are ready.
- If `git` is missing, download it from https://git-scm.com/downloads and reopen your terminal.
- If `node` is missing or below v18, download the LTS version from https://nodejs.org and reopen your terminal.

---

## 4. Install in 2 minutes (all platforms and agents)

Choose the option that matches your agent. Every option puts this folder where your agent reads skills.

### Option A: Antigravity (recommended if you use Antigravity)

**Install globally (available in every project on your computer):**

Windows (PowerShell):
```powershell
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills" | Out-Null
git clone https://github.com/daraoje79-cmd/professional-web-engineer "$HOME\.gemini\config\skills\professional-web-engineer"
```

macOS or Linux:
```bash
mkdir -p ~/.gemini/config/skills
git clone https://github.com/daraoje79-cmd/professional-web-engineer ~/.gemini/config/skills/professional-web-engineer
```

**Or install inside one project (great for sharing with a team via Git):**

Windows (PowerShell), run inside your project folder:
```powershell
New-Item -ItemType Directory -Force ".agents\skills" | Out-Null
git clone https://github.com/daraoje79-cmd/professional-web-engineer ".agents\skills\professional-web-engineer"
```

macOS or Linux, run inside your project folder:
```bash
mkdir -p .agents/skills
git clone https://github.com/daraoje79-cmd/professional-web-engineer .agents/skills/professional-web-engineer
```

Restart or start a new Antigravity conversation so it loads the skill.

### Option B: Claude Code

**Install globally (all projects):**

macOS or Linux:
```bash
mkdir -p ~/.claude/skills
git clone https://github.com/daraoje79-cmd/professional-web-engineer ~/.claude/skills/professional-web-engineer
```

Windows (PowerShell):
```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
git clone https://github.com/daraoje79-cmd/professional-web-engineer "$HOME\.claude\skills\professional-web-engineer"
```

**Or install inside one project only:**
```bash
mkdir -p .claude/skills
git clone https://github.com/daraoje79-cmd/professional-web-engineer .claude/skills/professional-web-engineer
```

### Option C: Any other AI coding agent (Cursor, Windsurf, Copilot, Codex, etc.)

1. Clone the skill into a permanent folder on your computer (or into `.agents/skills/professional-web-engineer` inside your project):
   ```bash
   git clone https://github.com/daraoje79-cmd/professional-web-engineer
   ```
2. Open `SKILL.md` and copy its contents into your agent's rules or custom instructions file (for example `AGENTS.md`, `.cursor/rules/`, or `.github/copilot-instructions.md`).
3. Keep the `references/`, `templates/`, and `scripts/` folders right next to `SKILL.md`, and tell your agent the folder path when starting a task:
   > "The `professional-web-engineer` skill folder is at `<path>`. Read `SKILL.md` and every file it references in `references/` and `templates/`."

### Option D: No Git (Download ZIP manually)

1. Open https://github.com/daraoje79-cmd/professional-web-engineer in your browser.
2. Click the green **Code** button, then click **Download ZIP**.
3. Extract (unzip) the downloaded file.
4. Rename the extracted folder from `professional-web-engineer-main` to `professional-web-engineer`.
5. Make sure `SKILL.md` is directly inside `professional-web-engineer` (not inside a nested subfolder).
6. Move that folder into your agent's skills directory:
   - Antigravity: `C:\Users\<YourName>\.gemini\config\skills\` (Windows) or `~/.gemini/config/skills/` (macOS/Linux)
   - Claude Code: `C:\Users\<YourName>\.claude\skills\` (Windows) or `~/.claude/skills/` (macOS/Linux)

---

## 5. Verify your installation

### 1. Confirm `SKILL.md` is in the right spot

Windows (PowerShell, Antigravity):
```powershell
Test-Path "$HOME\.gemini\config\skills\professional-web-engineer\SKILL.md"
```
Expected output: `True`

Windows (PowerShell, Claude Code):
```powershell
Test-Path "$HOME\.claude\skills\professional-web-engineer\SKILL.md"
```
Expected output: `True`

macOS or Linux (Antigravity / Claude Code):
```bash
ls -la ~/.gemini/config/skills/professional-web-engineer/SKILL.md
# or
ls -la ~/.claude/skills/professional-web-engineer/SKILL.md
```

### 2. Confirm the audit scripts run

Windows (PowerShell):
```powershell
node "$HOME\.gemini\config\skills\professional-web-engineer\scripts\audit.mjs" --help
node "$HOME\.gemini\config\skills\professional-web-engineer\scripts\check-project.mjs" --help
```

macOS or Linux:
```bash
node ~/.claude/skills/professional-web-engineer/scripts/audit.mjs --help
node ~/.claude/skills/professional-web-engineer/scripts/check-project.mjs --help
```

### 3. Confirm your agent sees the skill
Open a fresh chat in your coding agent and ask:
> `Do you see the professional-web-engineer skill?`

If it says yes, you are ready to build.

---

## 6. Beginner walkthrough: build your first site step by step

You do not need to write any code by hand to start. Here is the exact journey from an empty folder to a launched website:

### Step 1: Create a clean folder for your website
Windows (PowerShell):
```powershell
mkdir my-website
cd my-website
```
macOS or Linux:
```bash
mkdir my-website && cd my-website
```
Open `my-website` in your coding agent.

### Step 2: Activate the skill with your first prompt
Paste this prompt and replace the text inside `[ ]`:

```text
Use the professional-web-engineer skill to build [a website for my coffee roastery in Lagos].
Follow every phase in order. Do not skip intake, research, requirements, or design.
Ask me questions whenever a fact is unknown instead of guessing.
```

### Step 3: Answer the intake questions (Phase 0)
The agent will interview you about your business, audience, primary goal, brand colors/logo, domain name, pages, country (for privacy laws like GDPR, NDPR, CCPA), and real contact details.
- **Tip:** If you do not know an answer yet (for example, your final domain or office address), just say `"I do not know yet"`. The agent will mark it `[TO CONFIRM]` and list it in `TODO.md` instead of making up fake data.

### Step 4: Review research and approve requirements (Phases 1 and 2)
The agent creates:
- `docs/brief.md` (your answers)
- `docs/research.md` (study of 3 to 5 real competitors + verified stack docs)
- `docs/requirements.md` (your Software Requirements Specification, listing what the site **will** and **will not** do, with IDs like `FR-001` and measurable goals)

Read `docs/requirements.md`. Ask for changes if anything is missing, then reply: `Approved, move to Phase 3 (Design).`

### Step 5: Approve the architecture, visual direction, and effects (Phase 3)
The agent writes `docs/design.md` covering:
- Architectural, high-level, and detailed design
- Typography, color tokens, layout plan per page (no repeated 3-column stacks)
- 1 or 2 signature motion effects suited to your brand

Tell the agent what you want adjusted before a single line of app code is written. Changing design here takes minutes; changing it after coding takes hours.

### Step 6: Watch the agent set up Git, build, harden, and optimize (Phases 4 to 8)
The agent sets up Git, `.gitignore`, CI (`.github/workflows/ci.yml`), builds server-rendered pages with clean URLs, adds legal pages, breadcrumbs, real 404, unique SEO metadata, JSON-LD business schema, security headers, CSP, optimized images/fonts, and shrinks big JavaScript bundles.

### Step 7: Review tests, audit output, and release checklist (Phases 9 and 10)
Before calling the project finished, ask:
```text
Run scripts/check-project.mjs and scripts/audit.mjs against the production build,
check the site in a real browser for console errors, and show me the completed
release checklist with evidence for every ticked box.
```
Fix every `FAIL` item before deploying.

### Step 8: Maintain cleanly after launch (Phase 11)
Whenever you want to add a feature or fix a bug later, ask the agent to treat it as a change request (`templates/change-request.md`) so requirements, tests, and `CHANGELOG.md` stay in sync.

---

## 7. Ready-to-copy prompts

| What you want to do | Prompt to paste into your agent |
|---|---|
| **Start a new website** | `Use the professional-web-engineer skill to build [describe your site]. Follow every phase in order and start with Phase 0 Intake.` |
| **Redesign an existing site** | `Use the professional-web-engineer skill to redesign this project. Start with research, requirements, and design before editing code.` |
| **Pick signature effects** | `Using professional-web-engineer (references/effects.md), recommend the best 2 effects for [describe brand] and explain why. Wait for my approval before building.` |
| **Audit an existing website** | `Use the professional-web-engineer skill to run a full Phase 9 and Phase 10 audit on this site. Run audit.mjs and check-project.mjs, list every failure, and fix them.` |
| **Fix SEO across all pages** | `Use the professional-web-engineer skill (Phase 6 and references/seo.md) to audit and fix titles, descriptions, canonicals, h1s, sitemap.xml, robots.txt, schema, alt text, and share images.` |
| **Add legal pages safely** | `Use the professional-web-engineer skill (references/legal.md) to create Privacy Policy, Terms and Conditions, Cookie Policy, and Accessibility pages from my real business details. Mark unknowns [TO CONFIRM] and do not invent facts.` |
| **Harden security** | `Use the professional-web-engineer skill (Phase 7 and references/security.md) to configure CSP and security headers, validate forms server-side, remove production source maps, and run npm audit.` |
| **Add a feature post-launch** | `Use the professional-web-engineer skill (Phase 11). Treat this as a change request: [describe feature]. Do impact analysis and update requirements, tests, and CHANGELOG.md.` |
| **Set up custom domain docs** | `Use the professional-web-engineer skill to document exact DNS records, HTTPS, and canonical www/non-www redirects for [yourdomain.com] in docs/deploy.md.` |

---

## 8. The 12 engineering phases explained

Every phase produces a concrete **deliverable** and has a **definition of done**.

| Phase | Name | What happens | Deliverable | Reference file |
|---|---|---|---|---|
| **0** | Intake | Interviews you about business, brand, domain, pages, legal facts, stakeholders | `docs/brief.md` | `SKILL.md` |
| **1** | Research | Studies 3 to 5 competitors, checks official docs, identifies industry/legal rules, picks stack | `docs/research.md` | `SKILL.md` |
| **2** | Requirements | Runs Elicitation, Analysis, Specification, Validation, Management; writes 5 requirement types with IDs and acceptance criteria | `docs/requirements.md` | `references/requirements.md` |
| **3** | Design | Architectural, high-level, and detailed design; 6 design objectives; 5 UI principles; tokens, varied layouts, effects | `docs/design.md`, `docs/adr/` | `references/software-design.md`, `design.md`, `effects.md` |
| **4** | Setup and SCM | Initializes Git, `.gitignore`, branching rules, Conventional Commits, CI, `CHANGELOG.md` | Git repo, CI workflow | `references/scm-release.md` |
| **5** | Build | Coding standards, SSR/SSG, WCAG 2.2 AA accessibility, clean URLs, custom domain docs, 404/500, breadcrumbs, legal pages | Working site | `references/coding-standards.md`, `engineering.md`, `legal.md` |
| **6** | SEO and sharing | Unique title, meta description, canonical, one `<h1>`, OG/Twitter 1200x630 share images, alt text, sitemap, robots, favicon, JSON-LD | Verified metadata | `references/seo.md` |
| **7** | Security | CSP, HSTS, security headers, server-side input validation, CSRF/rate limiting, secret hygiene, `npm audit`, no prod source maps | Hardened build | `references/security.md` |
| **8** | Performance | Code splitting, JS budgets (<170 KB gzipped initial), AVIF/WebP images, self-hosted `woff2` fonts, CWV targets | Budgets met | `references/engineering.md` |
| **9** | Testing | 7-stage test process, testing pyramid (unit, integration, system, acceptance), automation, defect lifecycle, browser and script audits | `docs/test-plan.md`, green CI | `references/testing.md` |
| **10** | Release | Semantic version tag, changelog, rollback plan in `docs/deploy.md`, post-deploy smoke test, monitoring, signed release checklist | Tagged release (`v1.0.0`) | `references/scm-release.md`, `release-checklist.md` |
| **11** | Maintain | Change requests (corrective, adaptive, perfective, preventive), impact analysis, dependency updates, traceability upkeep | Change log | `references/scm-release.md` |

### Core engineering concepts built in
- **Requirements Engineering:** Five requirement types (Business, User, Functional, Non-Functional, Domain), MoSCoW prioritization, measurable criteria (replacing vague words like "fast" or "user-friendly"), and a traceability matrix connecting every requirement to design, code, and tests.
- **Software Design:** Three levels (Architectural, High-Level, Detailed), six objectives (Correctness, Completeness, Efficiency, Flexibility, Consistency, Maintainability), and five UI principles (Structure, Simplicity, Visibility, Feedback, Tolerance).
- **Coding Standards:** Consistent indentation, intent-focused comments, restricted globals, structured modular code, consistent naming and error handling, readable line lengths, short single-purpose functions, and clear error messages.
- **Testing:** The 7-stage testing process (Requirement Analysis, Test Planning, Test Case Design, Environment Setup, Execution, Defect Reporting, Test Closure), the Testing Pyramid (Unit -> Integration -> System -> Acceptance), test automation, and a formal Defect Lifecycle (`New -> Assigned -> Open -> Fixed -> Retest -> Verified -> Closed`, plus `Reopened`, `Deferred`, `Rejected`).
- **Configuration and Release Management (SCM):** Git workflow, controlled Change Management, reproducible Build Management, CI/CD, Semantic Versioning (`Major`, `Minor`, `Patch`, `Emergency`), Rollback Planning, and Post-Release Monitoring.

---

## 9. Signature motion effects catalogue

Instead of lifeless stacked sections, the skill lets your agent choose **1 or 2 signature effects** from `references/effects.md` that fit your brand story. Every effect must run at 60fps, respect `prefers-reduced-motion: reduce`, degrade gracefully on touch or unsupported browsers, and stay lightweight (lazy loaded, under ~20 KB gzipped per effect).

| Effect | Best suited for | How it is built |
|---|---|---|
| **Glass shatter** | Hero reveals, transitions, dramatic moments | Canvas or SVG clip-path Voronoi/Delaunay polygons that fracture and fall; static fallback |
| **Silk page** | Fashion, luxury, wellness | WebGL fragment shader noise flow (OGL or three.js); brand CSS gradient fallback |
| **Flashlight mode** | Portfolios, dark storytelling, reveal sections | Pointer-following radial CSS `mask-image` via `--x`/`--y`; tap or auto-drift on touch |
| **Pour scroll** | Beverage, food, liquid brands | Scroll-linked liquid SVG path morph or canvas fill |
| **Pond ripple** | Water, spa, calm brands | WebGL displacement shader ripple on pointer move or click |
| **Photo trail** | Creatives, galleries, agencies | Pointer spawns pooled, recycled image cards that scale and fade |
| **Sunset scroll** | Travel, hospitality, storytelling | Scroll-linked sky color and light interpolation across sections |
| **Follow text** | Expressive hero interactions | Letters or words trail the pointer with spring easing; disabled on touch |
| **Book flip** | Menus, catalogs, magazines, portfolios | 3D CSS `perspective` + `rotateY` or StPageFlip with keyboard controls and text alternative |
| **Liquid glass** | Controls, nav, cards over rich media | `backdrop-filter: blur() saturate()`, specular border, SVG refraction; solid contrast fallback |

---

## 10. Every command in one place (cheatsheet)

### Install

| Target | OS | Command |
|---|---|---|
| Antigravity (global) | Windows | `git clone https://github.com/daraoje79-cmd/professional-web-engineer "$HOME\.gemini\config\skills\professional-web-engineer"` |
| Antigravity (global) | macOS / Linux | `git clone https://github.com/daraoje79-cmd/professional-web-engineer ~/.gemini/config/skills/professional-web-engineer` |
| Antigravity (one project) | Windows | `git clone https://github.com/daraoje79-cmd/professional-web-engineer ".agents\skills\professional-web-engineer"` |
| Antigravity (one project) | macOS / Linux | `git clone https://github.com/daraoje79-cmd/professional-web-engineer .agents/skills/professional-web-engineer` |
| Claude Code (global) | macOS / Linux | `git clone https://github.com/daraoje79-cmd/professional-web-engineer ~/.claude/skills/professional-web-engineer` |
| Claude Code (global) | Windows | `git clone https://github.com/daraoje79-cmd/professional-web-engineer "$HOME\.claude\skills\professional-web-engineer"` |
| Claude Code (one project) | macOS / Linux | `git clone https://github.com/daraoje79-cmd/professional-web-engineer .claude/skills/professional-web-engineer` |

### Run the audit scripts

| Task | Command (replace `<skill>` with your install path) |
|---|---|
| Show `audit.mjs` help | `node <skill>/scripts/audit.mjs --help` |
| Audit a local site | `node <skill>/scripts/audit.mjs http://localhost:3000` |
| Audit a live site | `node <skill>/scripts/audit.mjs https://your-domain.com` |
| Audit with custom page limit | `node <skill>/scripts/audit.mjs https://your-domain.com --max=50` |
| Show `check-project.mjs` help | `node <skill>/scripts/check-project.mjs --help` |
| Check current project folder | `node <skill>/scripts/check-project.mjs .` |
| Check another project path | `node <skill>/scripts/check-project.mjs path/to/project` |

> On Windows PowerShell (Antigravity global install), `<skill>` is `"$HOME\.gemini\config\skills\professional-web-engineer"`.
> On macOS/Linux (Claude Code global install), `<skill>` is `~/.claude/skills/professional-web-engineer`.

### Update and uninstall

| Task | OS | Command |
|---|---|---|
| Update (Antigravity) | Windows | `git -C "$HOME\.gemini\config\skills\professional-web-engineer" pull` |
| Update (Antigravity) | macOS / Linux | `git -C ~/.gemini/config/skills/professional-web-engineer pull` |
| Update (Claude Code) | macOS / Linux | `git -C ~/.claude/skills/professional-web-engineer pull` |
| Update (Claude Code) | Windows | `git -C "$HOME\.claude\skills\professional-web-engineer" pull` |
| Uninstall (Antigravity) | Windows | `Remove-Item -Recurse -Force "$HOME\.gemini\config\skills\professional-web-engineer"` |
| Uninstall (Antigravity) | macOS / Linux | `rm -rf ~/.gemini/config/skills/professional-web-engineer` |
| Uninstall (Claude Code) | macOS / Linux | `rm -rf ~/.claude/skills/professional-web-engineer` |

### Essential Git commands (used in Phase 4, 5, 10)

```bash
git init -b main                   # Start Git in a new project
git checkout -b feat/contact-page  # Create a short-lived feature branch
git status                         # See changed files
git add -A                         # Stage changes
git commit -m "feat: add contact"  # Commit with Conventional Commits format
git push -u origin feat/contact-page
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0             # Publish a version tag
```

---

## 11. The two automated check scripts (with sample output)

Both scripts require **Node.js 18+** and have **zero npm dependencies**.

### 1. `scripts/audit.mjs` (audits a live or local website)

```bash
node scripts/audit.mjs https://your-site.com --max=200
```

**What it checks automatically:**
- `/robots.txt` exists (HTTP 200) and includes a `Sitemap:` line
- `/sitemap.xml` exists and contains `<loc>` URLs
- Favicon exists (`/favicon.ico` or `<link rel="icon">`)
- Unknown URL returns a real HTTP `404` status (not a soft 404 returning 200)
- HTTPS (for non-localhost URLs) and security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, no `X-Powered-By`)
- Every crawled page:
  - Unique `<title>` (catches missing or duplicate titles across pages)
  - Unique `<meta name="description">` (warns if under 70 or over 170 chars)
  - `<link rel="canonical">`
  - Exactly one `<h1>`
  - `<html lang="...">` and viewport meta tag
  - `og:image`, `og:title`, `twitter:card`, and `application/ld+json` structured data
  - `alt` attribute on every `<img>`
  - Breadcrumb markup on inner pages
  - Server-rendered text length (warns if SSR looks missing)
  - Flags em dashes (`\u2014`), `lorem ipsum`, purple/indigo gradients, and emoji in content
- Every first-party `<script src="...">`:
  - Warns over 150 KB raw, fails over 300 KB raw
  - Fails if `sourceMappingURL=` is present or if `<script>.map` is publicly downloadable

**Example output:**
```text
Checked 12 pages, 4 scripts
WARN https://example.com/about: no breadcrumb markup
FAIL https://example.com/blog/post-1: missing og:image
FAIL https://example.com/assets/app.js.map: source map publicly served

2 failures, 1 warnings
Reminder: also verify console errors, Lighthouse, axe, and legal text manually.
```

- **Exit code `0`**: zero failures (warnings may still exist, review them).
- **Exit code `1`**: one or more `FAIL` lines found (fails CI automatically).
- **Exit code `2`**: invalid command usage.

### 2. `scripts/check-project.mjs` (audits the project repository)

```bash
node scripts/check-project.mjs .
```

**What it checks automatically:**
- `README.md`, `.gitignore`, `.git`, `.env.example` (if `.env` exists)
- `docs/brief.md`, `docs/research.md`, `docs/requirements.md`, `docs/design.md`, `docs/test-plan.md`, `docs/deploy.md`
- `CHANGELOG.md`, `.github/workflows/*` CI file, tests folder (`tests/`, `test/`, `__tests__/`, or `e2e/`)
- `robots.txt` and `sitemap` source files
- Privacy, Terms, and Cookie pages
- `build`, `lint`, and `test` scripts inside `package.json`

**Example output:**
```text
PASS  README.md
PASS  .gitignore
PASS  Git repository
PASS  docs/brief.md
FAIL  docs/test-plan.md  (From templates/test-plan.md)
...
17/18 process checks passed
```

> **Important:** Automated scripts catch mechanical mistakes fast, but they never replace a real browser check for console errors, Lighthouse (aim for 90+ across all four categories), axe accessibility checks, manual keyboard testing, and review of legal text by a qualified lawyer.

---

## 12. Project templates and CI setup

The `templates/` folder gives your agent consistent, professional starting points for every project:

| Template | Copy to in your project | Purpose |
|---|---|---|
| `templates/srs.md` | `docs/requirements.md` | Software Requirements Specification with all 5 requirement types, IDs, MoSCoW priorities, open questions, and traceability matrix |
| `templates/test-plan.md` | `docs/test-plan.md` | Test objectives, scope, strategy across all 4 pyramid levels, environments, risks, test cases, and exit criteria |
| `templates/defect-report.md` | Issue tracker or `docs/defects/` | Standard bug report with severity, priority, repro steps, expected vs. actual result, and defect status lifecycle |
| `templates/change-request.md` | Issue tracker or `docs/changes/` | Controlled change request covering change type, impact analysis, approval, testing, and documentation updates |
| `templates/ci.yml` | `.github/workflows/ci.yml` | GitHub Actions workflow that runs lint, typecheck, tests, build, `npm audit`, `check-project.mjs`, and `audit.mjs` on every push and PR |

### Setting up the starter CI workflow in 1 minute
Copy `templates/ci.yml` into your website project at `.github/workflows/ci.yml`, adjust `npm run start` and port `3000` if your framework uses a different preview command or port (for example Astro `npm run preview` on `4321`, Vite on `4173`), and commit it. GitHub Actions will automatically verify every pull request.

---

## 13. What is inside this repository

```text
professional-web-engineer/
  SKILL.md                        Main phased workflow read by the coding agent
  README.md                       Full guide, commands, and beginner walkthrough
  LICENSE                         MIT license
  CHANGELOG.md                    Version history of this skill
  CONTRIBUTING.md                 How to contribute improvements
  SHARE.md                        Ready-to-post Boxing Day captions for social platforms
  .gitignore                      Git ignore rules
  .gitattributes                  Consistent LF line endings across OSes
  references/
    requirements.md               Requirements engineering stages, types, writing rules
    software-design.md            Architectural/high-level/detailed design, UI principles
    design.md                     Visual craft, tokens, layout variety, anti-patterns
    effects.md                    10 signature motion effects with fallbacks and budgets
    coding-standards.md           Indentation, naming, comments, function size, errors
    engineering.md                Stack choice, performance budgets, build, accessibility
    seo.md                        Metadata, sitemap, robots, favicons, JSON-LD, links
    security.md                   Headers, CSP, validation, CSRF, secrets, source maps
    legal.md                      Privacy, Terms, Cookies + consent, Accessibility
    testing.md                    7-stage test process, pyramid, automation, defects
    scm-release.md                Git, change control, build, CI/CD, semantic releases
    release-checklist.md          Final launch checklist (tick only verified items)
  templates/
    srs.md                        Software Requirements Specification template
    test-plan.md                  Test plan and test cases template
    defect-report.md              Defect report template
    change-request.md             Change request template
    ci.yml                        GitHub Actions CI starter workflow
  scripts/
    audit.mjs                     Dependency-free live/local site auditor (Node 18+)
    check-project.mjs             Dependency-free process artifact checker (Node 18+)
```

---

## 14. Hard rules the agent must obey

1. **Never guess.** Ask the user or log open questions in `docs/requirements.md` and `TODO.md`.
2. **Never fabricate data.** No fake testimonials, fake numbers, fake logos, fake addresses, or invented legal claims.
3. **No purple/indigo gradients, glowing blobs, or gradient text.**
4. **No emoji used as icons.** Real SVG icon libraries or custom SVGs only.
5. **No fake or placeholder fonts.** Self-hosted real fonts with `font-display: swap`.
6. **No em dashes** anywhere in site copy, docs, or code comments.
7. **No lazy layout stacks.** Every page needs its own layout intent; never default to 3 equal columns in a row.
8. **Clean routing and custom domain.** Every page gets its own lowercase, hyphenated URL, canonical host, HTTPS, breadcrumbs, internal links, and a real HTTP 404 page.
9. **Never skip legal pages.** Privacy Policy, Terms and Conditions, Cookie Policy (when cookies/trackers exist), and Accessibility statement must be present and flagged for review by a qualified lawyer.
10. **Server-side rendering or static generation.** Public content must exist in the initial HTML.
11. **Clean production output.** Fix every console error and warning, remove production source maps, and split/shrink oversized JS bundles.
12. **Evidence before "done".** Only tick release checklist items that were actually run and verified.

---

## 15. Update, uninstall, and troubleshooting

### Update to the latest version
If you installed with `git clone`:

Windows (PowerShell):
```powershell
git -C "$HOME\.gemini\config\skills\professional-web-engineer" pull
```
macOS or Linux:
```bash
git -C ~/.claude/skills/professional-web-engineer pull
```
(Change the folder path to match where you cloned it.)

### Uninstall
Delete the installed folder:

Windows (PowerShell):
```powershell
Remove-Item -Recurse -Force "$HOME\.gemini\config\skills\professional-web-engineer"
```
macOS or Linux:
```bash
rm -rf ~/.claude/skills/professional-web-engineer
```

### Troubleshooting

| Problem | Cause and fix |
|---|---|
| `git is not recognized` or `command not found: git` | Install Git from https://git-scm.com/downloads, close your terminal, and open a new one |
| `node is not recognized` or old Node version | Install Node.js 18+ LTS from https://nodejs.org and reopen your terminal |
| Agent says it does not see the skill | Restart the agent session. Verify `SKILL.md` sits directly inside `professional-web-engineer/SKILL.md` (not inside an extra nested folder) |
| `fatal: destination path '...' already exists` | The skill is already installed there. Run the `git -C ... pull` update command instead |
| `audit.mjs` fails with `no response` | Start your site first (for example `npm run build` then `npm run start`), then run `audit.mjs` in a second terminal window |
| `audit.mjs` reports `FAIL` lines | That is expected when catching launch issues. Paste the output to your agent and say: `Fix every FAIL reported by audit.mjs and re-run it.` |
| Agent tries to jump straight to code | Stop it and say: `Follow SKILL.md strictly from Phase 0. Produce each deliverable and wait for my approval.` |
| PowerShell blocks running scripts | `node` commands do not depend on PowerShell `.ps1` execution policies; run `node path\to\audit.mjs ...` directly |

---

## 16. Frequently asked questions

**Do I need to be a senior engineer to use this?**
No. Beginners can install it in 2 minutes and simply answer the agent's questions phase by phase. The skill enforces senior-level habits automatically.

**Which web frameworks does it work with?**
Any framework that supports server-side rendering or static generation, such as Astro, Next.js, Nuxt, SvelteKit, or Eleventy. It focuses on engineering discipline and measurable quality, not one vendor.

**Are the generated Privacy Policy and Terms legally final?**
No. The agent drafts them using your real business facts and marks unknowns `[TO CONFIRM]`, but a qualified lawyer in your jurisdiction should review them before launch.

**Can I use this for freelance or agency client projects?**
Yes. It is MIT licensed, free for personal, educational, and commercial use.

**Can I customize the rules for my team?**
Yes. Fork the repo or edit `SKILL.md` and `references/` to add your team's stack, brand tokens, or compliance rules, then install it in `.agents/skills/professional-web-engineer` inside your team's repo.

**Does it guarantee #1 rankings on Google?**
No tool can guarantee rankings. It ensures your technical SEO foundations (SSR HTML, unique metadata, canonicals, sitemap, robots, schema, alt text, fast Core Web Vitals) are built properly and verified.

---

## 17. Sharing, contributing, credits, and license

- **Share with another engineer:** Ready-to-post Boxing Day captions for LinkedIn, X/Twitter, WhatsApp, Telegram, and short video are in [SHARE.md](SHARE.md). If this skill saved you hours, please star the repo and pass it on.
- **Contribute:** Found a gap or want to add a check, template, or effect? Read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue or pull request.
- **Credits:** The requirements engineering, software design, coding standards, testing, and software configuration management phases are adapted from the SEN102/212 Software Engineering Process course material (Department of Software Engineering, Obafemi Awolowo University, Ile-Ife). The web craft, motion effects, SEO, security, legal workflow, and audit scripts are original to this skill.
- **License:** MIT License. See [LICENSE](LICENSE).

Happy Boxing Day, and build things you are proud to put your name on.
