# Testing reference

Source basis: SEN102/212 software testing section. Testing evaluates the system to find and fix differences between expected and actual results. It confirms the software is reliable, efficient, secure, maintainable, and user-friendly, and meets the specified requirements. Fixing a defect during testing costs far less than after deployment.

## Objectives
Detect defects before deployment, confirm user requirements are satisfied, verify components work, improve reliability and performance, prevent future failures, raise customer satisfaction.

## Testing process (follow in order)
1. Requirement analysis (derive testable conditions from `docs/requirements.md`)
2. Test planning
3. Test case design
4. Test environment setup
5. Test execution
6. Defect reporting
7. Test closure (report, lessons learned, exit criteria met)

## Levels and the testing pyramid
Many unit tests at the base, fewer integration tests, fewer system tests, fewest acceptance tests at the top.

| Level | What | Who | Web tools |
|---|---|---|---|
| Unit | Smallest components (functions, methods, classes, modules) independently. Detects bugs early, simplifies debugging | Developers, automated | Vitest, Jest, pytest, JUnit, NUnit |
| Integration | Modules working together: interfaces, data flow, communication errors. Approaches: top-down, bottom-up, big bang. Example: payment, database, and authentication modules | Developers or testers | Vitest or Jest with a test database, supertest, Playwright API tests |
| System | The complete integrated system against requirements: functional, performance, security, usability, stress. Example: full e-commerce flow from registration to checkout | Independent testers | Playwright, Cypress, Lighthouse, axe, k6 or Artillery for load, OWASP ZAP |
| Acceptance | Business requirements satisfied and ready to deploy. UAT, alpha (at developer site), beta (real users, real environment) | Client, end users | UAT script signed off by the client |

## Test plan (write `docs/test-plan.md` from `templates/test-plan.md`)
Components: objectives, scope (features to test and not to test), strategy (techniques, tools, approaches), test environment, resources (people, hardware, tools), schedule and milestones, roles and responsibilities, risk analysis with mitigation, exit criteria (conditions for stopping testing). A plan provides direction, reduces risk, prevents confusion, and ensures systematic testing.

## Test automation
Automate regression, repetitive, load, and smoke tests. Benefits: faster, repeatable, less human error, supports CI/CD, cheaper long term. Costs: initial effort, maintenance, skills, tool compatibility. Flow: write scripts, execute automatically, compare actual and expected results, generate reports.

Minimum automated suite for a website:
- Unit tests for logic (validation, formatting, pricing, utilities)
- Component tests for interactive UI
- E2E (Playwright): home loads, navigation to every page, contact form success and failure, 404 page returns 404, consent banner behavior, keyboard navigation
- Accessibility (axe) on every page
- Link checker and the `scripts/audit.mjs` run in CI
- Smoke test after every deploy

## Defect tracking and reporting
A defect is a flaw that causes incorrect behavior. Track every defect in an issue tracker (GitHub Issues, Jira, Bugzilla, Redmine, MantisBT) using `templates/defect-report.md`.

Fields: ID, title, description, severity (impact), priority (urgency), steps to reproduce, expected result, actual result, environment, status, assigned developer, attachments.

Lifecycle: New, Assigned, Open, Fixed, Retest, Verified, Closed. Alternatives: Reopened (failed retest), Deferred, Rejected.

## Test case example (unit)
```ts
// login validation, tested independently
import { describe, it, expect } from "vitest";
import { validateLogin } from "./validateLogin";

describe("validateLogin", () => {
  it("accepts a valid email and password", () => {
    expect(validateLogin("a@b.com", "Str0ng!pass").ok).toBe(true);
  });
  it("rejects an empty password", () => {
    expect(validateLogin("a@b.com", "").ok).toBe(false);
  });
  it("rejects a malformed email", () => {
    expect(validateLogin("not-an-email", "x").ok).toBe(false);
  });
});
```

## Best practices
Start testing early, automate repetitive tests, maintain detailed test cases, track defects properly, run regression testing before each release, test on real devices and browsers, keep test data out of production.

## Definition of done for testing
Test plan exists, all levels covered, automated suite green in CI, no open critical or high defects, acceptance signed off by the user, exit criteria met and recorded in a test closure report.
