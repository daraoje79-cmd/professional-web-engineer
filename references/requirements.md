# Requirements engineering reference

Source basis: SEN102/212 Software Engineering Process (Obafemi Awolowo University), requirements section, adapted for web projects. Requirements engineering (RE) is the systematic process of identifying, documenting, and managing requirements. It is the basis for design, build, test, and support. Weak RE causes scope creep, rework, and failed projects.

## Goals
1. Identify and capture requirements from customers, users, and regulators.
2. Make them clear, understood by everyone, and free of ambiguity.
3. Prioritize by significance and urgency.
4. Validate that they are achievable, verifiable, and within project limits.
5. Manage change across the project life cycle.

## Types of requirements (record each separately)
| Type | Meaning | Web example |
|---|---|---|
| Business | Why the project exists | Increase booking enquiries by a measurable amount |
| User | What users need to do | A visitor can book a table in under 1 minute |
| Functional | What the system must do (inputs, actions, outputs) | Contact form emails the owner and shows confirmation |
| Non-functional | How well it does it | LCP under 2.5s, 99.9% monthly availability, WCAG 2.2 AA, supports 10,000 concurrent users |
| Domain | Rules from the industry or law | Payments follow PCI-DSS, health data follows HIPAA, personal data follows GDPR/NDPR |

Non-functional categories to always consider: performance, usability, reliability, security, scalability, accessibility, SEO, maintainability.

## The five stages (cyclical, repeat to refine)
1. **Elicitation**: interviews, questionnaires, workshops, brainstorming, observation, document analysis, use cases and scenarios, competitor study. For this skill, Phase 0 intake and Phase 1 research are the elicitation.
2. **Analysis**: prioritize (MoSCoW: Must, Should, Could, Won't), cost-benefit, risk analysis, feasibility, modeling (data flow diagrams, ER diagrams, user flows). Remove contradictions, duplicates, and gaps.
3. **Specification**: write the SRS (see `templates/srs.md`). One meaning per requirement, a unique ID, a standard template, and a testable acceptance criterion.
4. **Validation**: reviews and inspections, prototypes or mockups shown to users, model validation, and deriving test cases from every requirement to prove it is checkable.
5. **Management**: version control and traceability (requirement to design to code to test), change control, impact analysis, stakeholder communication, tracking tool (GitHub Issues, Jira, Trello).

## Writing rules for a good requirement
- Use "shall" for mandatory, "should" for desirable.
- Measurable: replace "user-friendly" or "fast" with a number or a testable behavior. Example: "The home page shall reach Largest Contentful Paint under 2.5 seconds on a mid-range mobile device on 4G."
- Atomic: one requirement per statement.
- Complete: include error handling (what happens when payment fails, form errors, offline, empty states).
- Traceable: ID like `FR-012`, `NFR-004`, `DR-002`.
- Consistent: no conflicts. If stakeholders conflict, record it and resolve in a workshop, do not silently pick.

## Common challenges and countermeasures
| Challenge | Countermeasure |
|---|---|
| Ambiguous requirements | Precise wording, templates, examples, diagrams |
| Incomplete requirements | Checklists per type, error and edge case review |
| Changing requirements | Formal change control, impact analysis, avoid scope creep |
| Conflicting requirements | Facilitated workshops, negotiation, decision log |
| Stakeholder communication gaps | Regular sessions, plain language, mockups and prototypes |
| Technical constraints | Early feasibility study, document limits |
| Tooling | Track in a real tool with traceability |

## Definition of done for this phase
- `docs/requirements.md` exists with all five requirement types, IDs, priorities, acceptance criteria, and open questions.
- Open questions are marked, never guessed.
- The user has confirmed scope (what the site will and will not do).
