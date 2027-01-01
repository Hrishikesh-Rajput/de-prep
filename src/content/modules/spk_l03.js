export const note = `
# Lazy evaluation

**In simple words:** Spark writes down what you asked for and does nothing until you ask for a result.

## The ChaiKart example

You filter Pune orders and select the amount. Nothing runs until show().

## 1. Transformations and actions

| Transformation (lazy) | Action (runs) |
|---|---|
| select, filter, join, groupBy | show, count, collect, write |

## 2. Why be lazy

Seeing the whole plan lets the optimizer:

- apply filters early, even inside the file reader,
- read only the needed columns,
- combine steps into one pass.

## 3. Lineage

The recorded steps also let Spark rebuild a lost partition.

Use df.explain() to see the plan.

## 4. Going deeper: Repeated actions repeat work

Each action starts from the source unless data is cached. Calling count and then write reads and transforms twice, and if the source changes between them, the two can disagree.

Avoid debugging actions in production code, such as a count added only for a log message. Take counts from the written output or from job metrics.

## Common mistakes

- Timing a transformation and believing it was instant work.
- Expecting an error at the line that caused it; some appear only at the action.

## Interview tip

Give one optimisation that laziness makes possible.
`;

export const questions = [
  { id: 'spk-q11', topic: 'spk-l03', q: "Which is an action?", options: ["count", "filter", "select", "join"], answer: 0, exp: "Correct answer: count." },
  { id: 'spk-q12', topic: 'spk-l03', q: "When does Spark run the work?", options: ["At each line", "At import", "Never", "When an action is called"], answer: 3, exp: "Correct answer: When an action is called." },
  { id: 'spk-q13', topic: 'spk-l03', q: "One benefit of laziness?", options: ["Code needs no cluster", "No errors can happen", "Data is cached automatically", "The whole plan can be optimised"], answer: 3, exp: "Correct answer: The whole plan can be optimised." },
  { id: 'spk-q14', topic: 'spk-l03', q: "How do you see the plan?", options: ["df.plan_delete()", "df.sleep()", "df.explain()", "print(spark)"], answer: 2, exp: "Correct answer: df.explain()." },
  { id: 'spk-q15', topic: 'spk-l03', q: "Lineage helps to?", options: ["Encrypt data", "Rebuild lost partitions", "Name columns", "Create users"], answer: 1, exp: "Correct answer: Rebuild lost partitions." },
];

export const flashcards = [
  { id: 'spk-f9', topic: 'spk-l03', front: "Lazy?", back: "Recorded, not run." },
  { id: 'spk-f10', topic: 'spk-l03', front: "Action?", back: "Triggers execution." },
  { id: 'spk-f11', topic: 'spk-l03', front: "Pushdown?", back: "Filtering at the source." },
  { id: 'spk-f12', topic: 'spk-l03', front: "Lineage?", back: "The steps that produced data." },
];
