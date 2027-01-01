export const note = `
# Batch and stream together

**In simple words:** Lambda runs two paths; Kappa runs one streaming path and replays it.

## The ChaiKart example

Live sales now, exact sales tomorrow.

## 1. Lambda

| Layer | Gives |
|---|---|
| batch | complete, correct results later |
| speed | recent results quickly |
| serving | combines both |

Cost: two code paths that must agree.

## 2. Kappa

Everything is a stream. To fix logic, replay the retained log with new code into a new table and switch.

## 3. What Kappa needs

Long retention or a raw archive that can be replayed, and enough capacity to catch up.

## 4. Today

Table formats and engines that treat batch and stream alike make one codebase easier.

## 5. Choose

If daily results are enough, plain batch is simpler than both.

## In more depth

**Why two paths existed.** Early stream processors could lose or double count data, so a batch job corrected them later. Better guarantees removed much of that need.

**Switching over in Kappa.** Build the new table beside the old one, wait until it catches up, compare them, then point readers to it. Keep the old one until you are sure.

**Middle ground.** Many teams stream raw data into tables and run frequent small batches on top.

## Common mistakes

- Two paths with different definitions.
- Replaying without enough retention.

## Interview tip

State the cost of each.
`;

export const questions = [
  { id: 'stm-q66', topic: 'stm-l14', q: "Lambda's main cost?", options: ["No batch", "No speed", "One table", "Two code paths"], answer: 3, exp: "The same logic must be written and kept in step twice." },
  { id: 'stm-q67', topic: 'stm-l14', q: "Kappa fixes history by?", options: ["Editing rows by hand", "Running Excel", "Replaying the log", "Ignoring it"], answer: 2, exp: "The same streaming code reprocesses retained events." },
  { id: 'stm-q68', topic: 'stm-l14', q: "Kappa needs?", options: ["No storage", "Data retained for replay", "Two languages", "A batch only warehouse"], answer: 1, exp: "Replay is only possible if the old events still exist." },
  { id: 'stm-q69', topic: 'stm-l14', q: "If daily is enough?", options: ["Build Lambda anyway", "Use plain batch", "Build Kappa", "Add three layers"], answer: 1, exp: "The simplest design that meets the need costs least to run." },
  { id: 'stm-q70', topic: 'stm-l14', q: "The serving layer in Lambda?", options: ["Combines batch and recent results", "Stores passwords", "Deletes history", "Makes topics"], answer: 0, exp: "It answers queries from both the batch and recent results." },
];

export const flashcards = [
  { id: 'stm-f53', topic: 'stm-l14', front: "Lambda?", back: "Batch plus speed." },
  { id: 'stm-f54', topic: 'stm-l14', front: "Kappa?", back: "Stream only." },
  { id: 'stm-f55', topic: 'stm-l14', front: "Replay?", back: "Reprocess the log." },
  { id: 'stm-f56', topic: 'stm-l14', front: "Risk?", back: "Definitions differ." },
];
