# STATSPHERE — System Architecture Baseline

## Product boundary
STATSPHERE is the departmental digital ecosystem for the Department of Statistics, Faculty of Physical Sciences, University of Cross River State (UNICROSS), Calabar, Nigeria.

## Architecture principles
1. Modular domains with explicit ownership and authorization boundaries.
2. Private-by-default student and staff records.
3. Approved academic results are distinct from provisional calculations.
4. Institutional facts, grading rules and leadership records are administrator-managed, never fabricated.
5. Auditable changes for sensitive academic and administrative actions.
6. Responsive, accessible and low-bandwidth-aware experiences.
7. Every milestone leaves a working, testable application.

## Target logical architecture
- Experience layer: public website, student workspace, lecturer workspace, non-academic staff workspace, HOD/administrator workspace, student union workspace and alumni workspace.
- Identity layer: verified accounts, role assignments, granular permissions, sessions, recovery and optional MFA.
- Domain/API layer: academic records, curriculum, resources, research, community, events, notifications, careers, AI tutor and statistical laboratory.
- Data layer: normalized relational records, immutable academic history, audit events, file metadata and object storage.
- Intelligence layer: approved academic knowledge retrieval, tutoring, learning recommendations and statistical computation.
- Operations layer: monitoring, backups, CI/CD, incident response and data governance.

## Domain modules
- Identity & access
- Department profile and public content
- Academic structure and curriculum
- Student registry and academic transcript
- Results, GPA/CGPA and academic standing
- Academic excellence and public recognition
- Staff and lecturer directory
- Student Union and elections/engagement
- Alumni and mentorship
- Digital library and research repository
- Learning management
- Messaging, groups and discussions
- Events, calendar and notifications
- Career opportunities
- StatsBot and statistical tools
- Analytics, reporting and audit

## Initial implementation runtime
The first hosted milestone uses the AppDeploy deployment runtime: a Next.js static-export frontend and serverless TypeScript API with the platform's app-isolated key-value database. This enables a live foundation and a small persistent newsletter workflow.

This is an implementation-stage constraint, not a claim that the requested Django, Django REST Framework, PostgreSQL, Redis and Channels stack has already been provisioned. Those remain the preferred target architecture for a separately provisioned full institutional backend. Before confidential academic records or official results are introduced, the department must approve the hosting, database, identity, backup, data residency, access-control and operational arrangements. A migration/adaptor boundary should keep domain services independent of the initial hosting provider.

## Trust boundaries
- Public pages expose only approved institutional information.
- Authenticated private workspaces require verified identity and server-side authorization.
- Student academic records are restricted to the student and specifically authorized academic officers.
- Public excellence listings require approved results, explicit disclosure policy and appropriate consent.
- Uploaded files are private until reviewed and approved for publication.
- AI retrieval must enforce the same document-level permissions as the source repository.
- Administrative changes to results, roles and student status are audit logged.

## Initial public API
- GET /api/_healthcheck — service health.
- POST /api/newsletter — validate consent and persist a subscription.

## Delivery sequence
1. Architecture, schema, design system and public homepage.
2. Authentication, account lifecycle, roles and profile foundation.
3. Academic registry, curriculum, course registration and approved results.
4. GPA/CGPA engine, standing rules, history and controlled public recognition.
5. Library, research and thesis repository.
6. Student Union, alumni and community tools.
7. StatsBot, statistical laboratory and learning recommendations.
8. Administration, reporting, notifications, events and careers.
9. Security, privacy, performance, accessibility, backup and deployment verification.

## Decisions requiring institutional approval
- Official grading scale, GPA/CGPA precision and rounding.
- Academic standing and progression rules.
- Programme/course catalogue and session/semester definitions.
- Authoritative student/staff identity source and verification procedure.
- HOD and delegated administrator permissions.
- Public disclosure and consent policy for student achievements.
- Records retention, correction, export and deletion procedures.
- Hosting, data processor agreements, incident response and backup policy.
