# Software configuration management (SCM), build, and release

Source basis: SEN102/212 SCM section. SCM systematically controls changes to software artifacts throughout the life cycle: source code, documentation, test cases, requirements, design documents. It maintains consistency, integrity, traceability, and version control, prevents conflicts, and supports team collaboration. It enables Agile, DevOps, and CI/CD.

## Version control with Git
Git is a distributed VCS: every developer has a full local repository (compare centralized systems such as SVN).

Key concepts: repository, commit, branch, merge, remote.
Basic flow: modify files, stage (`git add`), commit (`git commit`), push (`git push`), pull (`git pull`).

| Command | Purpose |
|---|---|
| `git init` | Initialize repository |
| `git clone` | Copy a remote repository |
| `git add` | Stage changes |
| `git commit` | Snapshot staged changes |
| `git push` | Send commits to remote |
| `git pull` | Fetch and integrate remote changes |
| `git branch` | List, create, delete branches |
| `git merge` | Merge a branch |
| `git tag` | Mark a release |

### Rules for every project
- Repository from day one, with `.gitignore` (node_modules, build output, `.env`, OS files) and a `README.md`.
- Branching strategy: `main` is always deployable. Work on short-lived branches (`feat/contact-form`, `fix/404-status`, `chore/deps`). Merge via pull request after review and passing CI. Protect `main`.
- Commit often, small and focused. Use Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`. Message says what and why.
- Never commit secrets, build artifacts, or large binaries. If a secret leaks, rotate it, do not just delete it.
- Tag releases with semantic versions (`v1.2.0`).

## Change management
Change management handles modifications in a controlled, systematic way. Objectives: minimize disruption, maintain stability, ensure traceability, evaluate impact.

Process: change request submission, change evaluation (impact analysis on scope, time, cost, risk), approval or rejection, implementation, testing, documentation.

Types of change: corrective (fix defects), adaptive (adjust to new environment, browsers, laws), perfective (improve performance or features), preventive (reduce future problems, refactor, update dependencies).

Practical form: each change is an issue using `templates/change-request.md`, linked to its branch, pull request, and tests. Requirement changes also update `docs/requirements.md` and the traceability matrix.

## Build management
Converting source into a deployable product: compilation or bundling, packaging, dependency management, testing, linking. Use a lockfile, reproducible builds, one command (`npm run build`), and build in CI, never only on a laptop. Build tools by ecosystem: npm scripts, Vite, Turbopack, webpack, Maven, Gradle.

## Continuous integration and delivery (CI/CD)
CI builds and tests on every commit: early bug detection, faster development, better quality. Tools: GitHub Actions, GitLab CI/CD, Jenkins. Use `templates/ci.yml` as a starting point (install, lint, type check, test, build, audit).

## Release management
Planning, scheduling, and controlling releases: deliver stable software, coordinate deployment, reduce risk, ensure user readiness.

Activities: release planning, build preparation, testing, deployment, monitoring, maintenance. Also: version labeling, documentation (changelog), rollback planning, post-release monitoring.

| Release type | Meaning | Version bump |
|---|---|---|
| Major | Significant or breaking changes | 1.0.0 to 2.0.0 |
| Minor | Small improvements, backwards compatible | 1.0.0 to 1.1.0 |
| Patch | Bug fixes | 1.0.0 to 1.0.1 |
| Emergency | Critical fixes (hotfix branch, fast review, immediate patch) | patch |

Release checklist: all tests green, audit script passes, changelog updated, version tagged, rollback plan written (previous build kept, how to revert DNS or deploy), smoke test after deploy, monitoring and error tracking watched for the first hours.

## Relationship between testing and SCM
Testing detects defects, ensures functionality, validates requirements. SCM controls changes, maintains integrity, tracks versions. Together they improve reliability, maintainability, and collaboration.

## SCM best practices
Use branching strategies, commit frequently, keep documentation current, automate builds, use release tagging.
