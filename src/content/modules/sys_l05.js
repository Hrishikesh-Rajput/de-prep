export const note = `
# Rough numbers first

**In simple words:** Estimate traffic and storage before choosing anything.

## The ChaiKart example

10,000 orders a day now; 100 times more hoped for.

## 1. Useful facts

A day is about 86,400 seconds. One million events a day averages about 12 a second.

## 2. Steps

| Quantity | Calculation |
|---|---|
| average rate | events per day / 86,400 |
| peak rate | average times a peak factor |
| storage per day | events times bytes |
| per year | per day times 365 times copies |

## 3. Example

1,000,000 orders of 1 KB is about 1 GB a day, 365 GB a year before compression and copies.

## 4. State assumptions

Say the peak factor and retention you assumed.

## 5. Use the result

It decides whether one machine is enough.

## In more depth

**Bytes per second.** 120 events a second of 1 KB is about 120 KB a second, far below what one partition usually handles.

**Reads too.** Count queries and how much each scans. A dashboard scanning a year every minute can outweigh all the writes.

**Growth.** Design for perhaps ten times today with a clear path beyond, rather than a thousand times at once.

**Check** estimates against real measurements once the system runs.

## Common mistakes

- Designing for the average.
- Forgetting replicas and indexes.

## Interview tip

Round boldly and say the arithmetic aloud.
`;

export const questions = [
  { id: 'sys-q21', topic: 'sys-l05', q: "1,000,000 events a day is about how many a second?", options: ["1,000", "12", "100,000", "1"], answer: 1, exp: "1,000,000 divided by 86,400 seconds is about 11.6." },
  { id: 'sys-q22', topic: 'sys-l05', q: "1,000,000 records of 1 KB is about?", options: ["1 GB", "1 MB", "1 TB", "100 GB"], answer: 0, exp: "A million times a thousand bytes is a billion bytes." },
  { id: 'sys-q23', topic: 'sys-l05', q: "Design for?", options: ["Average only", "Zero", "The smallest day", "Peak with headroom"], answer: 3, exp: "Traffic is uneven, so the busiest moment sets the size." },
  { id: 'sys-q24', topic: 'sys-l05', q: "Yearly storage must include?", options: ["Only one day", "Column names", "Copies and retention", "Screen size"], answer: 2, exp: "Each retained day and each copy takes space." },
  { id: 'sys-q25', topic: 'sys-l05', q: "Why estimate first?", options: ["It replaces testing", "It is a formality", "It rules designs in or out", "It picks colours"], answer: 2, exp: "Rough numbers rule out designs that are far too small or too big." },
];

export const flashcards = [
  { id: 'sys-f17', topic: 'sys-l05', front: "Seconds per day?", back: "About 86,400." },
  { id: 'sys-f18', topic: 'sys-l05', front: "Peak factor?", back: "Busy over average." },
  { id: 'sys-f19', topic: 'sys-l05', front: "1 KB times a million?", back: "About 1 GB." },
  { id: 'sys-f20', topic: 'sys-l05', front: "Headroom?", back: "Spare capacity." },
];
