# Test plan: <Project name>

Version: 0.1  |  Date: <date>  |  Owner: <name>

## 1. Objectives
What testing must achieve.

## 2. Scope
In scope (features to test): 
Out of scope (features not to test, and why): 

## 3. Strategy
| Level | Approach | Tools | Owner |
|---|---|---|---|
| Unit | Automated, run on every commit | Vitest or Jest | Developers |
| Integration | Automated, test database | | Developers |
| System | Functional, performance, security, usability, stress | Playwright, Lighthouse, axe, k6, ZAP | QA |
| Acceptance | UAT with client, alpha then beta | UAT script | Client |
| Regression | Full automated suite before each release | CI | CI |
| Smoke | After every deploy | Playwright | CI |

## 4. Test environment
Browsers and versions, devices, OS, staging URL, test data, third-party sandboxes.

## 5. Resources
People, hardware, software tools, accounts.

## 6. Schedule and milestones
| Milestone | Date |
|---|---|

## 7. Roles and responsibilities

## 8. Risk analysis
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|

## 9. Requirements to test case mapping
| Requirement | Test case IDs |
|---|---|

## 10. Test cases
| ID | Requirement | Preconditions | Steps | Expected result | Actual | Status |
|---|---|---|---|---|---|---|
| TC-001 | FR-001 | | | | | |

## 11. Entry and exit criteria
Entry: build deployed to staging, smoke test passes.
Exit: all planned tests executed, no open critical or high defects, Lighthouse and axe targets met, acceptance signed off.

## 12. Test closure report
Summary of results, defects found and fixed, known issues accepted, lessons learned.
