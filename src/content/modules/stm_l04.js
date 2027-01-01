export const note = `
# Event time

**In simple words:** When something happened and when you heard of it are not the same.

## The ChaiKart example

A rider's phone is offline. A 09:58 sale arrives at 10:07.

## 1. Two clocks

| Clock | Meaning |
|---|---|
| event time | when it happened, inside the message |
| processing time | when the system handles it |

Business reports should normally use event time.

## 2. Windows

| Window | Shape |
|---|---|
| tumbling | fixed, no overlap |
| sliding | fixed length, moving step |
| session | closes after a gap of inactivity |

## 3. Late data

You must choose: wait longer, update an earlier result, or send late records aside.

## 4. Going deeper: Session windows and late updates

A session window grows while events keep arriving within the gap, so two separate sessions can merge when a late event fills the space between them.

Downstream tables must therefore accept corrections. Use an upsert keyed by window and key rather than appending, and tell report users whether recent numbers are final or provisional.

## 5. In more depth: Handling time in practice

Each event should carry the time it happened, in UTC, set by the device or service that saw it. Also record when it arrived; the difference between them is your measure of lateness.

Device clocks can be wrong. Reject or flag times far in the future or impossibly old, otherwise one bad phone can move the stream's sense of time and close windows early.

Windows can emit results at different moments: only when final, or early and then updated. Early results are useful on a dashboard and confusing in a financial report.

Joining two streams needs a time limit too, such as an order and its payment within 30 minutes, so that the engine can forget unmatched events.

ChaiKart shows live sales as provisional and publishes final figures next morning.

## Common mistakes

- Grouping by arrival time.
- Assuming events arrive in order.

## Interview tip

Give an example where the two clocks disagree.
`;

export const questions = [
  { id: 'stm-q16', topic: 'stm-l04', q: "Event time is?", options: ["When the event happened", "When it was processed", "When the server started", "The report date"], answer: 0, exp: "Correct answer: When the event happened." },
  { id: 'stm-q17', topic: 'stm-l04', q: "A 09:58 sale arriving at 10:07 belongs to which event-time hour?", options: ["09:00 to 10:00", "10:00 to 11:00", "Neither", "Both"], answer: 0, exp: "Correct answer: 09:00 to 10:00." },
  { id: 'stm-q18', topic: 'stm-l04', q: "Non-overlapping fixed windows are?", options: ["Sliding", "Session", "Random", "Tumbling"], answer: 3, exp: "Correct answer: Tumbling." },
  { id: 'stm-q19', topic: 'stm-l04', q: "A window closed by inactivity?", options: ["Tumbling", "Sliding", "Session", "Static"], answer: 2, exp: "Correct answer: Session." },
  { id: 'stm-q20', topic: 'stm-l04', q: "Why can events be late?", options: ["Clocks cannot exist", "Offline devices and network delays", "Keys are long", "Topics are sorted"], answer: 1, exp: "Correct answer: Offline devices and network delays." },
];

export const flashcards = [
  { id: 'stm-f13', topic: 'stm-l04', front: "Event time?", back: "Time it occurred." },
  { id: 'stm-f14', topic: 'stm-l04', front: "Processing time?", back: "Time handled." },
  { id: 'stm-f15', topic: 'stm-l04', front: "Tumbling?", back: "Back-to-back windows." },
  { id: 'stm-f16', topic: 'stm-l04', front: "Late data?", back: "Arrives after its window." },
];
