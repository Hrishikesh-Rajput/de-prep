export const note = `
# Connectors

**In simple words:** Ready made parts that move data into and out of Kafka without custom code.

## The ChaiKart example

Every change in the orders database appears as an event.

## 1. Connect

| Kind | Direction |
|---|---|
| source connector | system into Kafka |
| sink connector | Kafka out to a system |

Connect runs on its own workers, which share tasks and restart failed ones.

## 2. Debezium

A set of source connectors that read database transaction logs and publish one change event per row change, with before and after values.

## 3. Start

It takes an initial snapshot, then follows the log.

## 4. Delivery

Expect repeats after restarts; apply changes by key.

## 5. Transforms

Small changes such as renaming or masking fields can happen in the connector. Larger logic belongs in a stream processor.

## In more depth

**Offsets for sources.** Connect records how far each source connector has read, so a restart continues from there.

**Errors.** A sink can send records it cannot write to a dead letter topic instead of stopping.

**Source database impact.** If a log reader stops, the database may keep log files until they are read and fill its disk. Monitor it, and remove slots that are no longer used.

**Outbox pattern.** The application writes the event to a table in the same transaction, and the connector publishes it.

## Common mistakes

- Writing your own poller for a database.
- Not monitoring connector status.

## Interview tip

Describe the path from a row update to the warehouse.
`;

export const questions = [
  { id: 'stm-q41', topic: 'stm-l09', q: "A sink connector?", options: ["Reads into Kafka", "Deletes topics", "Sends Kafka data to a system", "Makes schemas"], answer: 2, exp: "Sink means data leaves Kafka for another system." },
  { id: 'stm-q42', topic: 'stm-l09', q: "Debezium reads?", options: ["Dashboards", "Database transaction logs", "Emails", "CSV uploads only"], answer: 1, exp: "It follows the log the database already writes." },
  { id: 'stm-q43', topic: 'stm-l09', q: "A change event includes?", options: ["Before and after values", "Only the table name", "A password", "Nothing"], answer: 0, exp: "Consumers can see both what a row was and what it became." },
  { id: 'stm-q44', topic: 'stm-l09', q: "After a connector restart expect?", options: ["Guaranteed no repeats", "Lost database", "New schema always", "Possible repeats"], answer: 3, exp: "It may resend events produced after its last saved position." },
  { id: 'stm-q45', topic: 'stm-l09', q: "Heavy joins belong in?", options: ["A connector transform", "The broker", "The key", "A stream processor"], answer: 3, exp: "Connector transforms are meant for small per message changes." },
];

export const flashcards = [
  { id: 'stm-f33', topic: 'stm-l09', front: "Source?", back: "Into Kafka." },
  { id: 'stm-f34', topic: 'stm-l09', front: "Sink?", back: "Out of Kafka." },
  { id: 'stm-f35', topic: 'stm-l09', front: "Debezium?", back: "Log based CDC." },
  { id: 'stm-f36', topic: 'stm-l09', front: "Snapshot?", back: "Initial copy." },
];
