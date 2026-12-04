# RELEAF roadmap — 30 November 2026

This record preserves the agreed phases and separates the current foundation from later deployment. AI plant and pest identification remains removed from scope. The development baseline uses no paid service.

| Phase | Milestone | Current status |
|---|---|---|
| 1 | Original Website Redesign — Milestone 1A | Accepted |
| 2 | Android-to-Web Conversion | Accepted |
| 3 | Functional, Responsive and Accessibility Acceptance | Accepted baseline |
| 4 | Weather Intelligence and PAGASA | Accepted |
| 4.1 | Gardening Intelligence Refinement | Accepted |
| 5 | FA-R5.0.5 — Automated PWA and Offline Acceptance | R3 passed 64 checks on release `eb37b731a06f33723cd627b2`; new builds require regression |
| 6 | Backend and Multi-User Infrastructure | In progress; Phase 6.1 foundation implemented, Windows browser acceptance pending |
| 7 | Connected Gardening | Planned |
| 8 | Security and Complete Testing | Planned |
| 9 | Public Deployment | Planned |
| 10 | Documentation and Handover | Final handover pending; implementation documentation included now |
| 11 | Final Submission | Planned |

## Phase 6.1 delivered foundation

- Private SQL schema, migrations, per-user shared accounts, hashed passwords, and expiring server sessions.
- Same-origin Node.js API and static application server on the established local origin.
- Explicit linking of a local profile to a shared account.
- Durable synchronization of profile names and garden reminders, including offline edits, retries, deletion tombstones, revision conflicts, and account/instance/cursor guards.
- Profile interface, automated SQL/API and local-application tests, and PowerShell installation/start/test scripts.
- Fourteen new browser scenarios plus a repeat of the 64-check PWA suite against the new release.

## Remaining work after Phase 6.1 acceptance

1. Migrate the local profile/reminder store to transactional IndexedDB before promising concurrent same-browser tab editing.
2. Define and implement any further shared-data scope, including media synchronization and its limits, privacy, and deletion behavior.
3. Add account recovery and account lifecycle controls before a public multi-user service.
4. Establish the deployment environment, HTTPS, Secure cookies, durable private storage, backups, and recovery procedure, then validate real access from separate physical devices.
5. Complete the later security, deployment, documentation, and submission gates. Completion of local architecture tests does not replace these gates.

These are remaining work items, not claims that new features are already available. No database reset, public deployment, external account creation, paid plan, or replacement of accepted educational content is performed by this package.
