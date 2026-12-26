# Software design reference

Source basis: SEN102/212 software design and UI design sections. Design transforms the requirements (SRS) into a form that is easy to implement. It moves attention from the problem domain to the solution domain. Review the design before coding, because changing design early is far cheaper than after most code is written.

## Design objectives (check each design against these)
Correctness (matches requirements), Completeness (all components, data structures, modules, external interfaces), Efficiency (resource use), Flexibility (can change), Consistency (no contradictions), Maintainability (simple enough for others to maintain).

## Three design levels (write each into `docs/design.md`)
1. **Architectural design**: overall structure and how parts relate. Choose the rendering model (SSR/SSG), hosting, data store, CMS, third-party services, and show a context diagram. Record each major choice and the reason as an ADR (architecture decision record) in `docs/adr/`.
2. **High-level design**: subsystems and modules and how they interact: routes and pages, shared layout, components, API endpoints, auth, forms pipeline, analytics, email. Show a component diagram.
3. **Detailed design**: per module, the data structures, algorithms, interfaces, validation rules, error states, and logical structure. Write a short module spec for non-trivial modules (for example: contact form handler, booking logic, cart).

Use diagrams (Mermaid in Markdown is fine): context, component, sequence for key flows, ER diagram for data.

## UI design
The UI is the visual part through which the user interacts with the system. Types: text-based (command line) and graphical (GUI). Websites are GUIs. GUI characteristics: windows, icons, menus, pointing. For the web, translate them into: layouts and panels, real SVG icons, navigation menus, pointer and touch targets.

### Five UI design principles (apply and review each)
1. **Structure**: organize the interface purposefully, put related things together, separate unrelated things, make similar things look alike. Drives the information architecture and navigation.
2. **Simplicity**: make common tasks easy, use the user's language, provide shortcuts for longer procedures.
3. **Visibility**: show all options needed for a function without distracting with extra or redundant information.
4. **Feedback**: keep users informed about actions, state changes, and errors in clear, concise, unambiguous language (loading states, success messages, inline form errors).
5. **Tolerance**: be flexible, reduce the cost of errors and misuse, allow undo and redo, accept varied inputs (phone formats, whitespace), prevent errors where possible, confirm destructive actions.

Combine these with `references/design.md` (visual language) and `references/effects.md` (motion).

## Design review checklist (before coding)
- [ ] Every requirement maps to a design element (traceability matrix row)
- [ ] Architecture, high-level, and detailed design documented
- [ ] Diagrams present and consistent with each other
- [ ] Error, empty, loading, and offline states designed
- [ ] Five UI principles reviewed
- [ ] Mockups or prototype shown to the user and approved
- [ ] Design objectives (the six above) checked
