#!/usr/bin/env node
// Usage: node check-project.mjs [project-root]
// Verifies that the engineering process artifacts exist. Does not judge content quality.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`Usage: node check-project.mjs [project-root]

Checks that core software engineering process artifacts exist in a web project:
  - README.md, .gitignore, Git repository, .env.example (when .env is present)
  - docs/brief.md, research.md, requirements.md, design.md, test-plan.md, deploy.md
  - CHANGELOG.md, CI workflow, tests directory, robots.txt and sitemap sources
  - Privacy, Terms, and Cookie pages, plus build/lint/test scripts in package.json

Arguments:
  project-root  Folder to inspect (default: current directory ".")

Exit codes: 0 = all checks passed, 1 = missing items, 2 = invalid path`);
  process.exit(0);
}

const root = args[0] || ".";
if (!existsSync(root)) {
  console.error(`Error: directory not found: ${root}`);
  process.exit(2);
}
const has = (p) => existsSync(join(root, p));
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build", ".astro", ".nuxt", ".svelte-kit"]);
const results = [];
const check = (ok, label, hint) => results.push({ ok, label, hint });

check(has("README.md"), "README.md", "Setup, scripts, env vars, deploy");
check(has(".gitignore"), ".gitignore", "Ignore node_modules, build output, .env");
check(has(".git"), "Git repository", "git init, commit early");
check(has(".env.example") || !has(".env"), ".env.example when .env is used", "Document env vars without secrets");
check(has("docs/brief.md"), "docs/brief.md", "Phase 0 intake");
check(has("docs/research.md"), "docs/research.md", "Phase 1 research");
check(has("docs/requirements.md"), "docs/requirements.md", "SRS from templates/srs.md");
check(has("docs/design.md"), "docs/design.md", "Architecture, high-level, detailed design");
check(has("docs/test-plan.md"), "docs/test-plan.md", "From templates/test-plan.md");
check(has("docs/deploy.md"), "docs/deploy.md", "DNS, hosting, rollback plan");
check(has("CHANGELOG.md"), "CHANGELOG.md", "Release notes per version");
check(has(".github/workflows") && readdirSync(join(root, ".github/workflows")).length > 0, "CI workflow", "templates/ci.yml");
check(["tests", "test", "__tests__", "e2e"].some(has), "Tests directory", "Unit, integration, e2e");
check(has("public/robots.txt") || has("app/robots.ts") || has("src/pages/robots.txt.ts"), "robots.txt source", "SEO");
check(has("public/sitemap.xml") || has("app/sitemap.ts") || has("src/pages/sitemap.xml.ts"), "sitemap source", "SEO");

for (const page of ["privacy", "terms", "cookie"]) {
  const found = ["src", "app", "pages", "public", "content"].some((d) => {
    if (!has(d)) return false;
    const walk = (dir) => readdirSync(join(root, dir), { withFileTypes: true }).some((e) =>
      e.isDirectory() && !SKIP_DIRS.has(e.name) ? walk(join(dir, e.name)) : e.name.toLowerCase().includes(page));
    return walk(d);
  });
  check(found, `${page} page`, "Legal pages are required");
}

if (has("package.json")) {
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  const s = pkg.scripts || {};
  for (const k of ["build", "lint", "test"]) check(Boolean(s[k]), `npm script: ${k}`, "Needed by CI");
}

let failed = 0;
for (const r of results) {
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.label}${r.ok ? "" : "  (" + r.hint + ")"}`);
  if (!r.ok) failed++;
}
console.log(`\n${results.length - failed}/${results.length} process checks passed`);
process.exitCode = failed ? 1 : 0;
