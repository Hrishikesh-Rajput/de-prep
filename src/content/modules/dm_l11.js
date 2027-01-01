export const note = `
# Data Vault

**In simple words:** Keep identities, relationships and descriptions in separate tables, and only ever add rows.

## The ChaiKart example

The customer's identity is one table. Which orders belong to the customer is another. City and phone, which change, sit in a third.

## 1. The three table types

| Table | Holds | ChaiKart |
|---|---|---|
| **Hub** | unique business keys | hub_customer: cust_id |
| **Link** | relationships between hubs | link_customer_order |
| **Satellite** | descriptions over time | sat_customer: city, load date |

Every table records when and from which source a row arrived.

## 2. Why it helps

- **Insert-only** loads keep full history and are easy to audit.
- A new source adds a new satellite without changing old tables.
- Hubs, links and satellites can load in parallel, often with hash keys.

## 3. The cost

There are many tables and many joins. Analysts do not query it directly. Teams build star schemas on top.

## 4. When to use it

Many sources, frequent change and strict audit needs. For one small shop database it is too much.

## 5. Going deeper: Business vault and marts

The raw vault stores source data as received in hub, link and satellite form. An optional business vault adds derived rules, such as a single chosen city when sources disagree. Marts then present stars to users.

Satellites are often split by source or by rate of change, so that a rarely changing field is not rewritten whenever a fast one changes.

## Common mistakes

- Putting descriptive columns in a hub.
- Pointing dashboards straight at the raw vault.

## Interview tip

Say what goes in a hub, a link and a satellite.
`;

export const questions = [
  { id: 'dm-q51', topic: 'dm-l11', q: "Where do business keys live?", options: ["Satellite", "Junk dimension", "Hub", "Bridge index"], answer: 2, exp: "Hubs hold identities." },
  { id: 'dm-q52', topic: 'dm-l11', q: "Where does Asha's changing city go?", options: ["Hub", "Satellite", "Link", "Date dimension"], answer: 1, exp: "Satellites hold descriptive history." },
  { id: 'dm-q53', topic: 'dm-l11', q: "What connects customer and order?", options: ["Hub", "Link", "Satellite", "Snapshot"], answer: 1, exp: "Links hold relationships." },
  { id: 'dm-q54', topic: 'dm-l11', q: "How are changes normally recorded?", options: ["By inserting new rows", "By overwriting", "By deleting the hub", "By renaming tables"], answer: 0, exp: "This keeps the audit trail." },
  { id: 'dm-q55', topic: 'dm-l11', q: "Main drawback for analysts?", options: ["No history", "It cannot store dates", "Only one source is allowed", "Many joins, so marts are built on top"], answer: 3, exp: "It is designed for integration." },
];

export const flashcards = [
  { id: 'dm-f41', topic: 'dm-l11', front: "Hub?", back: "Business keys." },
  { id: 'dm-f42', topic: 'dm-l11', front: "Link?", back: "Relationships between hubs." },
  { id: 'dm-f43', topic: 'dm-l11', front: "Satellite?", back: "Attributes with history." },
  { id: 'dm-f44', topic: 'dm-l11', front: "Best fit?", back: "Many changing sources and audit needs." },
];
