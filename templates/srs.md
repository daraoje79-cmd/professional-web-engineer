# Software Requirements Specification: <Project name>

Version: 0.1  |  Date: <date>  |  Author: <name>  |  Status: Draft / Approved by <client>

## 1. Introduction
1.1 Purpose
1.2 Scope (what the system will do) and out of scope (what it will not do)
1.3 Definitions and acronyms
1.4 Stakeholders and users (roles, goals)

## 2. Business requirements
| ID | Requirement | Success measure |
|---|---|---|
| BR-001 | | |

## 3. User requirements
| ID | As a <role> I want <goal> so that <reason> | Priority |
|---|---|---|
| UR-001 | | Must |

## 4. Functional requirements
| ID | Requirement (shall) | Acceptance criterion | Priority | Source | Test ID |
|---|---|---|---|---|---|
| FR-001 | | Given / When / Then | Must | Stakeholder, date | TC-001 |

## 5. Non-functional requirements
| ID | Category | Requirement (measurable) | Verification |
|---|---|---|---|
| NFR-001 | Performance | LCP under 2.5s on mid-range mobile, 4G | Lighthouse in CI |
| NFR-002 | Availability | 99.9% monthly | Uptime monitor |
| NFR-003 | Accessibility | WCAG 2.2 AA | axe, manual keyboard test |
| NFR-004 | Security | All data in transit over HTTPS, OWASP Top 10 reviewed | Header scan, ZAP |
| NFR-005 | Scalability | <number> concurrent users | Load test |
| NFR-006 | SEO | Unique title, description, canonical per page | `scripts/audit.mjs` |

## 6. Domain and legal requirements
| ID | Regulation or standard | Impact |
|---|---|---|
| DR-001 | GDPR / NDPR / CCPA / PCI-DSS / HIPAA (as applicable) | |

## 7. Constraints and assumptions
Budget, deadline, hosting, existing systems, brand rules, assumptions to confirm.

## 8. Open questions (never guess, resolve before design)
| # | Question | Owner | Due |
|---|---|---|---|

## 9. Traceability matrix
| Requirement | Design element | Code (module or PR) | Test case |
|---|---|---|---|
| FR-001 | | | |

## 10. Change log
| Version | Date | Change | Approved by |
|---|---|---|---|
