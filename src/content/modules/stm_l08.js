export const note = `
# Agreeing on message shape

**In simple words:** Keep schemas in one place and allow only changes that do not break readers.

## The ChaiKart example

Checkout adds a coupon field to order events.

## 1. Formats

Avro, Protobuf and JSON Schema describe fields and types. Binary formats are compact.

## 2. Registry

Producers register a schema and send its id with each message; consumers fetch it.

## 3. Compatibility

| Mode | Promise | Upgrade first |
|---|---|---|
| backward | new schema reads old data | consumers |
| forward | old schema reads new data | producers |
| full | both | either |

## 4. Safe changes

Add optional fields with defaults. Do not reuse a removed field's identity or change types.

## 5. Breaking change

Use a new topic or version and move readers.

## In more depth

**Why not just JSON.** Without a schema, a producer can change a field name and every consumer discovers it at run time. A registry moves that failure to the moment of publishing.

**Transitive modes** check a new version against all earlier ones, not only the last, which matters when old messages stay on the topic for a long time.

**In CI.** Test compatibility in the producer's build, so a breaking change never reaches production.

## Common mistakes

- Free form JSON with no rules.
- Renaming a field and calling it minor.

## Interview tip

Give an example of a backward compatible change.
`;

export const questions = [
  { id: 'stm-q36', topic: 'stm-l08', q: "A schema registry stores?", options: ["The messages", "Message schemas and versions", "Passwords", "Consumer code"], answer: 1, exp: "It keeps each version of the schemas that messages refer to." },
  { id: 'stm-q37', topic: 'stm-l08', q: "Backward compatible means?", options: ["Old can never read", "New schema can read old data", "No schema", "Data is sorted"], answer: 1, exp: "Readers on the new schema can still read messages already written." },
  { id: 'stm-q38', topic: 'stm-l08', q: "A safe change is?", options: ["Adding a field with a default", "Changing int to text", "Removing a required field", "Renaming at will"], answer: 0, exp: "Old data simply takes the default for the new field." },
  { id: 'stm-q39', topic: 'stm-l08', q: "With backward mode upgrade first?", options: ["Producers", "Brokers only", "Nobody", "Consumers"], answer: 3, exp: "They must understand the new schema before it is produced." },
  { id: 'stm-q40', topic: 'stm-l08', q: "Avro is?", options: ["A consumer group", "A cluster", "A compact schema based format", "A dashboard"], answer: 2, exp: "Avro uses a schema to encode data compactly." },
];

export const flashcards = [
  { id: 'stm-f29', topic: 'stm-l08', front: "Registry?", back: "Schema store." },
  { id: 'stm-f30', topic: 'stm-l08', front: "Backward?", back: "New reads old." },
  { id: 'stm-f31', topic: 'stm-l08', front: "Forward?", back: "Old reads new." },
  { id: 'stm-f32', topic: 'stm-l08', front: "Default?", back: "Value when missing." },
];
