export const note = `
# Combining streams

**In simple words:** To join moving data you must say how long to wait for the other side.

## The ChaiKart example

Match each order with its payment.

## 1. Join kinds

| Join | Matches |
|---|---|
| stream to stream | two events within a time range |
| stream to table | each event with the latest record |
| table to table | two current states |

## 2. Time bound

"Payment within 30 minutes of the order." Without a bound the state grows for ever.

## 3. Outer results

An order with no payment is only known after the wait ends.

## 4. Enrichment

Adding the customer's city uses a table built from a changelog topic.

## 5. Partitioning

Both streams must be keyed the same way, or data is reshuffled first.

## In more depth

**Choosing the window.** Too short and real matches are reported as missing; too long and state and memory grow. Measure how late payments usually are and set the limit above that.

**Duplicates multiply.** Two copies of a payment produce two joined rows. Deduplicate by id before joining.

**As of joins.** To use the price that was valid when the order was made, join on event time against versioned records, not the latest value.

## Common mistakes

- No time limit on a stream join.
- Assuming the table holds the value as of the event time.

## Interview tip

Say how unmatched orders are reported.
`;

export const questions = [
  { id: 'stm-q46', topic: 'stm-l10', q: "A stream to stream join needs?", options: ["No state", "A batch job", "A time bound", "A single partition only"], answer: 2, exp: "Without a limit the engine must remember every event for ever." },
  { id: 'stm-q47', topic: 'stm-l10', q: "Adding customer city to each event is?", options: ["Table to table", "Stream to table join", "A window count", "Replication"], answer: 1, exp: "Each event is matched with the customer's current record." },
  { id: 'stm-q48', topic: 'stm-l10', q: "An unmatched order is known?", options: ["After the wait ends", "Immediately", "Never", "Before it arrives"], answer: 0, exp: "Only then is it certain no match will arrive." },
  { id: 'stm-q49', topic: 'stm-l10', q: "Without a bound the state?", options: ["Grows without limit", "Stays empty", "Shrinks", "Resets hourly"], answer: 0, exp: "Every unmatched event must be kept." },
  { id: 'stm-q50', topic: 'stm-l10', q: "Joined streams should be keyed?", options: ["Differently", "Not at all", "By random", "The same way"], answer: 3, exp: "Matching keys must meet on the same worker." },
];

export const flashcards = [
  { id: 'stm-f37', topic: 'stm-l10', front: "Stream join?", back: "Events within a window." },
  { id: 'stm-f38', topic: 'stm-l10', front: "Enrichment?", back: "Join to a table." },
  { id: 'stm-f39', topic: 'stm-l10', front: "State?", back: "Waiting events." },
  { id: 'stm-f40', topic: 'stm-l10', front: "Timeout?", back: "Give up point." },
];
