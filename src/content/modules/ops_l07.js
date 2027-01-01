export const note = `
# Privacy

**In simple words:** Collect what you need, show it only to those who need it, and delete it when you should.

## The ChaiKart example

Asha's phone number should not appear in the sales dashboard.

## 1. Techniques

| Technique | What it does | Reversible |
|---|---|---|
| masking | hides part when shown | original still stored |
| tokenization | replaces with a token from a secure lookup | yes, by the vault |
| hashing | fixed fingerprint | not directly, but guessable for phones |
| encryption | unreadable without a key | yes, with the key |

## 2. Principles

Minimise, limit purpose, set retention, allow access and deletion requests. Laws such as India's DPDP Act and the EU GDPR require many of these; get legal advice for specifics.

## 3. Going deeper: Deletion in analytical stores

Deleting a row in a table format leaves old files until vacuum, and copies may exist in exports, caches and backups. Write down how each is handled and how long it takes.

One technique is to encrypt each customer's data with its own key and destroy the key on request. It is powerful but must be designed from the start.

## Common mistakes

- Thinking a plain hash of a phone number is anonymous.
- Copying production data into test.

## Interview tip

Say how you would delete one customer everywhere.
`;

export const questions = [
  { id: 'ops-q31', topic: 'ops-l07', q: "Showing 98xxx20 instead of the number is?", options: ["Partitioning", "Masking", "Compaction", "Indexing"], answer: 1, exp: "Correct answer: Masking." },
  { id: 'ops-q32', topic: 'ops-l07', q: "Why is hashing phone numbers weak alone?", options: ["All numbers can be tried", "Hashes are random each time", "It deletes data", "It is reversible by design"], answer: 0, exp: "Correct answer: All numbers can be tried." },
  { id: 'ops-q33', topic: 'ops-l07', q: "Data minimisation means?", options: ["Collect only what is needed", "Compress everything", "Delete all data", "Keep everything for ever"], answer: 0, exp: "Correct answer: Collect only what is needed." },
  { id: 'ops-q34', topic: 'ops-l07', q: "Test environments should use?", options: ["A copy of production personal data", "Public dumps", "Passwords in files", "Masked or synthetic data"], answer: 3, exp: "Correct answer: Masked or synthetic data." },
  { id: 'ops-q35', topic: 'ops-l07', q: "To erase a customer you need?", options: ["Only the first table", "A bigger cluster", "Knowledge of every place holding their data", "No lineage"], answer: 2, exp: "Correct answer: Knowledge of every place holding their data." },
];

export const flashcards = [
  { id: 'ops-f25', topic: 'ops-l07', front: "PII?", back: "Data identifying a person." },
  { id: 'ops-f26', topic: 'ops-l07', front: "Masking?", back: "Hide on display." },
  { id: 'ops-f27', topic: 'ops-l07', front: "Tokenization?", back: "Swap for a token." },
  { id: 'ops-f28', topic: 'ops-l07', front: "Retention?", back: "How long it is kept." },
];
