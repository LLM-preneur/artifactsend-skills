# Diagram kinds for a codebase

Pick by the reader's question. One page holds one to four of these.

| The question | Diagram | Mermaid type | Evidence to collect |
|---|---|---|---|
| What is this system and what does it talk to? | System context | `flowchart LR` | Entry points, outside SDKs and base URLs |
| What runs, and what stores data? | Service and data store map | `flowchart LR` with subgraphs | Start files, workers, schema files, queue and cache clients |
| What happens on one request? | Sequence | `sequenceDiagram` | The route, each call site in order, each write |
| What is in the database? | Entity relationship | `erDiagram` | Schema or migration files, ORM models |
| What states can this thing be in? | State | `stateDiagram-v2` | The status field, every place that sets it |
| Where does it run? | Deployment | `flowchart TB` with subgraphs | Dockerfiles, infrastructure code, CI workflows |
| Which module depends on which? | Module map | `flowchart TD` | Import statements, package manifests |

## Which ones for which reader

- **New engineer**: system context, then the service and data store map, then one sequence for the most common request.
- **Pull request reviewer**: one sequence or module map for the changed path only, with changed boxes marked.
- **Security or compliance reviewer**: the service and data store map with what data crosses each arrow, then deployment.
- **Client taking over the code**: system context, deployment, and the ER diagram.
- **Non-technical stakeholder**: system context only, in plain words.

## Patterns

### System context

```mermaid
flowchart LR
  user([Customer in a browser])
  app[Web app]
  api[Orders API]
  db[(Orders database)]
  pay{{Payment provider}}
  mail{{Email provider}}

  user -->|"places an order"| app
  app -->|"calls"| api
  api -->|"reads and writes orders"| db
  api -->|"creates a charge"| pay
  pay -.->|"sends payment webhook"| api
  api -.->|"queues receipt email"| mail
```

Shapes: `([ ])` a person, `[ ]` our code, `[( )]` a data store, `{{ }}` an outside service. Solid arrows are calls, dotted arrows are events, queues and webhooks.

### Service and data store map

```mermaid
flowchart LR
  subgraph Web
    app[Web app]
  end
  subgraph Backend
    api[Orders API]
    worker[Receipt worker]
  end
  subgraph Data
    db[(Orders database)]
    q[[Receipt queue]]
  end

  app -->|"calls"| api
  api -->|"writes orders"| db
  api -.->|"publishes order.paid"| q
  q -.->|"delivers"| worker
  worker -->|"reads order"| db
```

### Sequence for one request

```mermaid
sequenceDiagram
  autonumber
  actor U as Customer
  participant A as Web app
  participant O as Orders API
  participant D as Orders database
  participant P as Payment provider

  U->>A: Submit order
  A->>O: POST /orders
  O->>D: Insert order (pending)
  O->>P: Create charge
  P-->>O: Charge accepted
  O->>D: Mark order paid
  O-->>A: 201 with order id
  A-->>U: Show receipt
```

Keep it to one path. Put the error path in a second diagram or an `alt` block with one branch.

### Entity relationship

```mermaid
erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : "is sold as"

  ORDER {
    uuid id PK
    uuid customer_id FK
    string status
    timestamp paid_at
  }
```

List only the columns the reader's question needs: keys, the status field, and the two or three that carry meaning.

### State

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> paid: charge accepted
  pending --> failed: charge declined
  paid --> refunded: refund issued
  failed --> [*]
  refunded --> [*]
```

### Marking what a pull request changed

```mermaid
flowchart LR
  api[Orders API]
  worker[Receipt worker]
  q[[Receipt queue]]
  api -.->|"publishes order.paid"| q
  q -.->|"delivers"| worker
  classDef changed stroke-width:3px,stroke-dasharray:0
  classDef added stroke-width:3px,stroke-dasharray:6 3
  class worker changed
  class q added
```

Say under the diagram what the heavy and dashed outlines mean. Do not rely on color alone.

## Syntax that breaks a diagram

- A label with punctuation, brackets or a slash goes in double quotes: `-->|"POST /orders"|`.
- `end` is reserved. Do not use it as a node id.
- Node ids are short and plain (`api`, `db`). The readable name goes in the label.
- One statement per line. No trailing semicolons needed.

## Evidence table

Under every diagram:

| Box or arrow | Proof | Note |
|---|---|---|
| Orders API | `services/orders/src/server.ts:12` | Starts the HTTP server |
| Orders API → Payment provider | `services/orders/src/pay.ts:40` | Creates a charge |
| Payment provider → Orders API | `services/orders/src/routes/webhook.ts:8` | Signed webhook |
| Receipt queue | `infra/queues.tf:22` | Declared; consumer in `worker/receipt.ts:5` |

For a reader outside the company, keep the table but shorten paths to the service folder.
