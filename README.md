# professional-web-engineer

An agent skill that makes a coding agent build websites the way a professional engineer does: research, intentional design, real icons and fonts, signature motion, SEO, SSR, security, legal pages, performance, testing, and a verified release audit.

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
- Other agents: place it where the agent loads skills, or paste `SKILL.md` into its rules file and keep the `references/` and `scripts/` folders beside it.

## Use
Start a project with: "Use the professional-web-engineer skill to build <your site>."
Before finishing, the agent runs `node scripts/audit.mjs https://your-site` and the release checklist.

## Contents
- `SKILL.md`: the phased workflow
- `references/`: design, effects, SEO, security, legal, engineering, release checklist
- `scripts/audit.mjs`: dependency-free launch audit (Node 18+)

