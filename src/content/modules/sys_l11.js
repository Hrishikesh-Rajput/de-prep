export const note = `
# Features for a model

**In simple words:** Compute useful facts about customers and serve them the same way in training and live.

## The ChaiKart example

Suggest an item at checkout.

## 1. Features

Items bought before, spend in 30 days, popular items in the city.

## 2. Two paths

| Path | Use |
|---|---|
| offline | build training data from history |
| online | fetch fresh features in milliseconds |

## 3. Training-serving skew

If the two compute features differently, the model performs worse live. Share definitions; a **feature store** helps.

## 4. Point in time

Training rows must use only what was known then, or the model learns from the future.

## 5. Feedback

Log what was shown and what was bought.

## In more depth

**Batch or on demand.** Suggestions computed nightly and looked up by customer are simple and fast. Suggestions that depend on the current cart need a live service.

**Cold start.** A new customer has no history, so fall back to popular items.

**Measure the effect** with a controlled test against the old behaviour; better accuracy offline does not promise more sales.

**Privacy.** Use only data customers agreed to.

## Common mistakes

- Leaking future data.
- No fallback when features are missing.

## Interview tip

Explain point in time correctness.
`;

export const questions = [
  { id: 'sys-q51', topic: 'sys-l11', q: "Training-serving skew is?", options: ["A slow disk", "A large table", "Features computed differently in each", "A join type"], answer: 2, exp: "The model sees live values unlike those it learned from." },
  { id: 'sys-q52', topic: 'sys-l11', q: "Point-in-time correct means?", options: ["All data is used", "Only data known then is used", "Newest values everywhere", "No dates"], answer: 1, exp: "Training on later facts would leak the future." },
  { id: 'sys-q53', topic: 'sys-l11', q: "Online features need?", options: ["Nightly delivery only", "Low latency", "Manual lookup", "No storage"], answer: 1, exp: "The suggestion must appear while the customer waits." },
  { id: 'sys-q54', topic: 'sys-l11', q: "A feature store helps?", options: ["Share definitions", "Replace models", "Print reports", "Delete history"], answer: 0, exp: "One definition serves both training and live use." },
  { id: 'sys-q55', topic: 'sys-l11', q: "If features are missing?", options: ["Crash checkout", "Block the customer", "Guess randomly", "Use a simple fallback"], answer: 3, exp: "Checkout must keep working without suggestions." },
];

export const flashcards = [
  { id: 'sys-f41', topic: 'sys-l11', front: "Feature?", back: "A model input." },
  { id: 'sys-f42', topic: 'sys-l11', front: "Offline?", back: "Training." },
  { id: 'sys-f43', topic: 'sys-l11', front: "Online?", back: "Live serving." },
  { id: 'sys-f44', topic: 'sys-l11', front: "Leakage?", back: "Using the future." },
];
