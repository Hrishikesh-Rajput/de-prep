export const note = `
# Data contracts

**In simple words:** The producer promises what the data looks like; changes are agreed, not sprung.

## The ChaiKart example

The app team changes amount from a number to text like "Rs 250". The pipeline breaks at night.

## 1. What a contract states

- Fields, types and meaning.
- Required values and keys.
- Freshness and volume expectations.
- Owner and how changes are announced.

## 2. Enforce it

Check in the producer's CI and at ingestion. A document nobody checks is only a wish.

## 3. Change safely

Adding an optional field is usually compatible. Removing, renaming or retyping is breaking: publish a new version and migrate.

## 4. Going deeper: Who pays for a break

A contract works when the producer sees the consumer's failure as their own. Put the check in the producer's pipeline, so a breaking change cannot be released unnoticed.

Include meaning as well as types: changing amount from rupees to paise keeps it a number and still breaks every report. Units and definitions belong in the contract.

## Common mistakes

- Writing it without the producer.
- No consequence when it is violated.

## Interview tip

Give a breaking and a non-breaking change.
`;

export const questions = [
  { id: 'ops-q36', topic: 'ops-l08', q: "Which change is usually breaking?", options: ["Adding an optional field", "Changing a number to text", "Adding a description", "Writing a test"], answer: 1, exp: "Correct answer: Changing a number to text." },
  { id: 'ops-q37', topic: 'ops-l08', q: "Who must agree a contract?", options: ["Only the analyst", "Producer and consumers", "Only the intern", "Nobody"], answer: 1, exp: "Correct answer: Producer and consumers." },
  { id: 'ops-q38', topic: 'ops-l08', q: "Where to enforce it?", options: ["Producer CI and ingestion", "Only in a slide", "In the dashboard colour", "After users complain"], answer: 0, exp: "Correct answer: Producer CI and ingestion." },
  { id: 'ops-q39', topic: 'ops-l08', q: "A violation should?", options: ["Be silently accepted", "Delete the source", "Rename tables", "Block or quarantine and alert"], answer: 3, exp: "Correct answer: Block or quarantine and alert." },
  { id: 'ops-q40', topic: 'ops-l08', q: "For a breaking change?", options: ["Change it overnight", "Hide it", "Publish a new version and migrate", "Ignore consumers"], answer: 2, exp: "Correct answer: Publish a new version and migrate." },
];

export const flashcards = [
  { id: 'ops-f29', topic: 'ops-l08', front: "Data contract?", back: "Agreed schema and promises." },
  { id: 'ops-f30', topic: 'ops-l08', front: "Breaking?", back: "Consumers fail." },
  { id: 'ops-f31', topic: 'ops-l08', front: "Compatible?", back: "Old readers still work." },
  { id: 'ops-f32', topic: 'ops-l08', front: "Enforce?", back: "Automated checks." },
];
