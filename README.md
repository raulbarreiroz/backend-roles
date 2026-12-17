# Backend engineering

A technical knowledge base organized by role and increasing engineering complexity. Independent labs demonstrate design decisions, implementations and trade-offs; they are not production systems or claims of professional seniority.

[Portfolio](https://raulbarreiroz.github.io/portfolio-design-lab/) · [Engineering standard](docs/ENGINEERING_STANDARD.md)

## Explore the labs

| Level | Project | Setup |
| --- | --- | --- |
| [junior](https://github.com/raulbarreiroz/backend-roles/tree/junior) | Library REST API — Express, Prisma, SQLite and JWT | [Run instructions](https://github.com/raulbarreiroz/backend-roles/blob/junior/SETUP.md) |
| [semi-senior](https://github.com/raulbarreiroz/backend-roles/tree/semi-senior) | Payment-order service — synchronous HTTP, queue and cache ports with local adapters | [Run instructions](https://github.com/raulbarreiroz/backend-roles/blob/semi-senior/SETUP.md) |
| [senior](https://github.com/raulbarreiroz/backend-roles/tree/senior) | Flight booking — five bounded contexts, CQRS, event sourcing and saga sketch | [Run instructions](https://github.com/raulbarreiroz/backend-roles/blob/senior/SETUP.md) |

## Portable reference implementation

Idempotency contract for a payment request (local, no payment provider).

Run from the repository root:

```sh
node --test lab/*.test.mjs
```

- [Implementation](lab/idempotency.mjs)
- [Tests](lab/idempotency.test.mjs)

Process-local synchronous Map only. No durable store, concurrent workers, or external side effects; production requires a unique key and transaction around receipt/outbox.

## Engineering considerations

- **junior:** SQLite and seeded demo credentials; no deployment evidence.
- **semi-senior:** Mock payment and default in-memory broker/cache; stock check/decrement is not atomic and duplicate delivery is not guarded.
- **senior:** File event store hydration catches all errors and may truncate data; no durable concurrency guarantee. Do not use it for real bookings.

[Engineering review and next improvements](docs/ENGINEERING_REVIEW.md).
