# Diagram kinds and patterns

Each pattern is valid Mermaid. Replace the labels with the user's words.

## Process flowchart

Steps in order with decisions. Rounded boxes start and end, rectangles are steps, diamonds are questions.

```mermaid
flowchart TD
  start([Refund requested])
  check{"Within 30 days?"}
  manager{"Over $200?"}
  approve[Manager approves]
  pay[Refund to original card]
  deny[Explain policy, offer store credit]
  done([Customer notified])

  start --> check
  check -->|yes| manager
  check -->|no| deny
  manager -->|yes| approve --> pay
  manager -->|no| pay
  pay --> done
  deny --> done
```

Check: every diamond has a labeled exit for each answer, and every path reaches an end.

## Decision tree

One question at a time, leading to a recommendation.

```mermaid
flowchart LR
  q1{"How many people sign?"}
  q2{"Is legal review needed?"}
  a[Send the standard agreement]
  b[Send to legal first]
  c[Use the multi-party template]

  q1 -->|one| q2
  q1 -->|two or more| c
  q2 -->|no| a
  q2 -->|yes| b
```

## Swimlane: who does what

One subgraph per person or team. Arrows that cross a lane are handoffs, which is where work gets stuck.

```mermaid
flowchart LR
  subgraph Sales
    s1[Send proposal]
    s2[Collect signature]
  end
  subgraph Finance
    f1[Check credit]
    f2[Issue invoice]
  end
  subgraph Delivery
    d1[Kick-off call]
  end

  s1 --> f1 --> s2 --> f2 --> d1
```

## Org chart

```mermaid
flowchart TD
  ceo["Dana Lee<br/>Chief Executive"]
  cto["Sam Ortiz<br/>Engineering"]
  cro["Priya Shah<br/>Revenue"]
  e1["Platform team (6)"]
  e2["Product team (8)"]
  r1["Sales (5)"]
  r2["Customer success (4)"]

  ceo --> cto
  ceo --> cro
  cto --> e1
  cto --> e2
  cro --> r1
  cro --> r2
```

Read every name and title back to the user before sending. Use teams with a head count below the second level unless names are asked for.

## Timeline or roadmap

Use a Gantt chart when dates and lengths matter.

```mermaid
gantt
  title Website relaunch
  dateFormat YYYY-MM-DD
  axisFormat %b %d
  section Design
  Wireframes        :done, w1, 2027-01-05, 10d
  Visual design     :active, w2, after w1, 14d
  section Build
  Templates         :b1, after w2, 15d
  Content migration :b2, after w2, 20d
  section Launch
  Testing           :t1, after b2, 7d
  Go live           :milestone, m1, after t1, 0d
```

Use a timeline when it is a sequence of moments without lengths.

```mermaid
timeline
  title Company history
  2023 : Founded
       : First customer
  2024 : Seed round
  2025 : Opened second office
  2026 : 100 customers
```

## Customer journey

The score from 1 to 5 is how the step feels to the customer. Ask the user for it. Do not guess.

```mermaid
journey
  title Booking a first appointment
  section Find us
    Searches online: 3: Customer
    Reads reviews: 4: Customer
  section Book
    Fills the form: 2: Customer
    Gets a confirmation text: 5: Customer, Front desk
  section Visit
    Waits in reception: 2: Customer
    Meets the specialist: 5: Customer, Specialist
```

## Mind map

```mermaid
mindmap
  root((Launch plan))
    Audience
      Existing customers
      New segment
    Channels
      Email
      Partners
      Events
    Risks
      Supply
      Pricing
```

## Syntax that breaks a diagram

- A label with punctuation, brackets, a slash or a currency sign goes in double quotes: `check{"Over $200?"}`.
- `end` is reserved. Do not use it as a box id.
- Box ids are short and plain (`start`, `q1`). The readable name goes in the label.
- A line break inside a label is `<br/>`.
- In a Gantt chart every task needs a start (a date or `after id`) and a length (`10d`) or an end date.

## Sharing a diagram that already exists

| It was made in | Export as | Send as |
|---|---|---|
| Mermaid (text) | the text | a Markdown page with a `mermaid` block |
| Excalidraw | SVG or PNG | `document` |
| draw.io (diagrams.net) | SVG, PNG or PDF | `document` |
| Lucidchart, Miro, Figma, FigJam | PDF or PNG | `document` |
| An HTML page with the diagram in it | the HTML file | `html`, with the files it loads in `files` |

SVG and PDF stay sharp when the reader zooms. Prefer them over PNG for anything with small text.
