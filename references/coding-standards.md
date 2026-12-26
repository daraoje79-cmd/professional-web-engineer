# Coding standards and guidelines

Source basis: SEN102/212 coding section. Coding translates the design into source code plus internal documentation so conformance to the specification is easy to verify. The goal is not to cut coding effort but to cut the cost of testing and maintenance later. Code is read far more than it is written, so readability and understandability are explicit objectives.

## Goals
1. Faithfully translate the design into executable code.
2. Reduce the cost of later phases (testing, maintenance).
3. Make programs readable and maintainable.

## Choosing language and tools (characteristics to weigh)
Readability, portability, generality, brevity, error checking, cost, quick translation (fast builds), efficiency, modularity, wide availability and support. For the web prefer TypeScript with strict mode over untyped JavaScript for error checking.

## Coding standards (enforce with tools, not memory)
| Standard | Rule | Tooling |
|---|---|---|
| Indentation | Consistent indentation shows control structure, conditional body, and scope blocks | Prettier / EditorConfig |
| Inline comments | Explain why, key aspects of the algorithm, and non-obvious decisions, not what the line obviously does | Code review |
| Use of globals | Limit and document what may be global. Prefer modules and dependency injection | ESLint `no-restricted-globals` |
| Structured programming | Structured and modular code. No `goto`-style jumps or spaghetti control flow | ESLint complexity rules |
| Naming conventions | One convention for variables, constants, types, files. Follow the language idiom (for example camelCase variables, PascalCase components and types, UPPER_SNAKE constants) | ESLint naming rules |
| Error return and exception handling | One consistent error strategy across the code base, no swallowed errors | Lint rules, tests |

## Coding guidelines
1. **Line length**: keep lines readable. The course guideline is 80 characters. Using 80 to 100 with a formatter is acceptable.
2. **Spacing**: use spaces around operators and after commas. `cost = price + (price * salesTax)` not `cost=price+(price*salesTax)`.
3. **Well documented**: public functions, modules, and non-obvious logic carry documentation comments. The course rule of thumb is about one comment line per three source lines for teaching code. In production, prefer self-documenting names plus comments that explain intent, and keep them accurate.
4. **Short functions**: a function does one thing. The course guideline is a hard cap of 10 source lines. Treat that as the ideal and keep functions short enough to understand at a glance (target under about 20 lines, split anything over 40). Long functions hide bugs.
5. **No goto and no tangled control flow**: use early returns, guard clauses, and small helpers.
6. **Inline comments** where they aid readability.
7. **Meaningful error messages**: say what failed, why, and what to do. User-facing messages are human, internal logs carry context and IDs. Never expose stack traces to users.

## Web-specific additions
- Single responsibility per component. Presentational and data logic separated.
- No dead code, no commented-out code, no stray `console.log` in shipped code.
- Validate input at boundaries, escape output.
- Accessibility and semantics are part of coding standards, not extras.
- Dependency hygiene: justify each dependency, pin versions, audit.
- Review: every change goes through a pull request with a review checklist (standards followed, tests added, docs updated, no secrets).

## Definition of done for coding
Lint and format clean, type check clean, tests written and passing, no console errors, documented, reviewed, committed with a meaningful message.
