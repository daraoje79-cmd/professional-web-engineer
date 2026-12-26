# Contributing

Thank you for helping improve this skill. It is free for everyone, so quality matters.

## Ways to help
- Report a problem: open an issue with what you asked the agent, what it did, and what you expected.
- Suggest a rule: explain the failure it prevents.
- Add a reference, template, or effect recipe.
- Improve the scripts or add checks.
- Translate the README.

## Ground rules
1. Rules must be specific and testable. "Make it good" is not a rule. "LCP under 2.5s on mobile" is.
2. Never add guidance that encourages guessing or inventing facts.
3. No em dashes in any file. Use commas, periods, colons, or parentheses.
4. Keep `SKILL.md` short enough to read in one pass. Put detail in `references/`.
5. Scripts stay dependency free (Node 18+). Run `node --check scripts/<file>.mjs` before submitting.
6. Verify claims against official documentation. Link the source in the pull request.
7. Use Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`.

## How to submit a change
```
git clone https://github.com/daraoje79-cmd/professional-web-engineer
cd professional-web-engineer
git checkout -b feat/my-change
# edit files
node --check scripts/audit.mjs
node --check scripts/check-project.mjs
git add -A
git commit -m "feat: describe your change"
git push origin feat/my-change
```
Then open a pull request on GitHub describing what changed and why.
