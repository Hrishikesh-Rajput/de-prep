export const note = `
# The data lifecycle

**In simple words:** Data is born, collected, stored, shaped and finally used. Each step hands it to the next.

## The ChaiKart example

Asha buys 5 pens and a book (order 101). The app creates the data, a job ingests it, it is stored, a transform calculates the amount 250, and Kabir sees it in a report.

## 1. The five stages

| Stage | What happens | ChaiKart |
|---|---|---|
| **Generate** | a system creates data | checkout saves order 101 |
| **Ingest** | data is moved in | nightly copy of new orders |
| **Store** | kept safely | raw and clean tables |
| **Transform** | cleaned, joined, summed | amount = qty x price |
| **Serve** | used by people and apps | sales dashboard |

## 2. What runs underneath every stage

- **Security:** who may see it.
- **Data quality:** is it correct.
- **Orchestration:** what runs when.
- **Monitoring:** did it work.

## 3. Raw data first

Keep an untouched copy of what arrived. If a calculation was wrong, you can rebuild from the raw copy instead of asking the source again.

## 4. Going deeper: Where things go wrong between stages

Most faults live at the hand-offs. A source changes a column and ingestion breaks. A file arrives twice and storage holds duplicates. A transformation drops rows and serving shows a smaller total.

Put one check at each hand-off: rows received, rows accepted, rows rejected and rows published. If ChaiKart received 4 orders and published 3, those counts point to the stage that lost one. Also decide how long each stage keeps its data, because raw data kept for 90 days allows a 90 day rebuild.

## Common mistakes

- Overwriting raw data with cleaned data.
- Designing ingestion before knowing how the data will be used.
- Forgetting that old data must be archived or deleted.

## Interview tip

Describe the lifecycle with one real example, from the event that creates the data to the decision it supports.
`;

export const questions = [
  { id: 'fnd-q6', topic: 'fnd-l02', q: "Asha places order 101. Which stage of the lifecycle is this?", options: ["Serve", "Transform", "Generate", "Archive"], answer: 2, exp: "Correct answer: Generate." },
  { id: 'fnd-q7', topic: 'fnd-l02', q: "Calculating amount = qty x price belongs to which stage?", options: ["Ingest", "Transform", "Generate", "Serve"], answer: 1, exp: "Correct answer: Transform." },
  { id: 'fnd-q8', topic: 'fnd-l02', q: "Why keep a raw copy of ChaiKart's data?", options: ["You can rebuild results if a transform was wrong", "It makes dashboards prettier", "It replaces backups of the app", "It removes duplicates by itself"], answer: 0, exp: "Correct answer: You can rebuild results if a transform was wrong." },
  { id: 'fnd-q9', topic: 'fnd-l02', q: "A dashboard that Kabir reads is part of which stage?", options: ["Generate", "Ingest", "Store", "Serve"], answer: 3, exp: "Correct answer: Serve." },
  { id: 'fnd-q10', topic: 'fnd-l02', q: "Which concern applies to every stage?", options: ["Only page layout", "Only font choice", "Security", "Only logo design"], answer: 2, exp: "Correct answer: Security." },
];

export const flashcards = [
  { id: 'fnd-f5', topic: 'fnd-l02', front: "Five lifecycle stages?", back: "Generate, ingest, store, transform, serve." },
  { id: 'fnd-f6', topic: 'fnd-l02', front: "What is ingestion?", back: "Moving data from a source into your platform." },
  { id: 'fnd-f7', topic: 'fnd-l02', front: "Why keep raw data?", back: "So results can be rebuilt. ChaiKart can recompute sales from raw orders." },
  { id: 'fnd-f8', topic: 'fnd-l02', front: "What sits under all stages?", back: "Security, quality, orchestration and monitoring." },
];
