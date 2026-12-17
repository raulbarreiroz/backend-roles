# Engineering review — baseline

Static inventory of the default branch and the three level branches on 2026-12-17. The baseline default branch contained only README.md; the existing labs remain intact. This is a preliminary engineering assessment, not a security certification or execution result.

| Branch | Tracked files | Implementation evidence | Gap |
| --- | ---: | --- | --- |
| junior | 19 | Library REST API — Express, Prisma, SQLite and JWT | SQLite and seeded demo credentials; no deployment evidence. |
| semi-senior | 19 | Payment-order service — synchronous HTTP, queue and cache ports with local adapters | Mock payment and default in-memory broker/cache; stock check/decrement is not atomic and duplicate delivery is not guarded. |
| senior | 20 | Flight booking — five bounded contexts, CQRS, event sourcing and saga sketch | File event store hydration catches all errors and may truncate data; no durable concurrency guarantee. Do not use it for real bookings. |

## Baseline rubric (provisional, not a candidate score)

| Criterion | Earned | Maximum |
| --- | ---: | ---: |
| Technical accuracy | 16 | 25 |
| Depth and complexity | 13 | 20 |
| Runnable implementations (static evidence only) | 12 | 20 |
| Code quality | 6 | 10 |
| Documentation | 7 | 10 |
| Automated checks present | 0 | 10 |
| Presentation | 2 | 5 |
| Total | 56 | 100 |

Credit is limited to repository artifacts; no integration, external service, scale or deployment execution was verified. Zero automated-check credit means no meaningful executable test suite found in the baseline branch inventory. Scores are a subjective prioritization aid, not measured proficiency.

## Proposed iteration

Introduce transactional outbox, durable idempotency, concurrent stock reservation and replay tests before real adapters.

Acceptance: documented fixtures, deterministic positive and negative assertions, failure semantics, explicit environmental limitations, and independently inspectable test results. The new portable lab is an initial bounded improvement; earlier branches still require individual integration and security validation.
