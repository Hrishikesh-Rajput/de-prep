export const note = `
# Planning for failure

**In simple words:** Decide what can break, how long you can be down and how much data you can lose.

## The ChaiKart example

A whole region is unavailable for a day.

## 1. Targets

**RTO** is time to recover; **RPO** is data you may lose.

## 2. Levels

| Protection | Guards against |
|---|---|
| copies in one zone | disk failure |
| across zones | a facility failing |
| across regions | a regional outage |
| separate backups | deletion and corruption |

## 3. Strategies

Backup and restore is cheap and slow. A warm standby costs more and recovers faster. Running in two regions costs most.

## 4. Include everything

Data, code, infrastructure definitions, secrets and access.

## 5. Test

Rehearse, time it and fix what was missed.

## In more depth

**Not everything needs the same target.** Orders may need minutes; an old report can wait a day. Tiering avoids paying the highest price for all data.

**Failing back.** Returning to the first region needs the data written meanwhile to be copied home. Plan that too.

**Bad writes** replicate instantly. Versioned tables and point in time restore let you return to the moment before the mistake.

## Common mistakes

- Replication treated as backup.
- A plan never tried.

## Interview tip

Tie the strategy to RTO and cost.
`;

export const questions = [
  { id: 'cld-q61', topic: 'cld-l13', q: "RPO measures?", options: ["Query speed", "Team size", "Storage tier", "Acceptable data loss"], answer: 3, exp: "It says how much recent data may be missing after recovery." },
  { id: 'cld-q62', topic: 'cld-l13', q: "Replication protects against deletion?", options: ["Yes always", "Only on Mondays", "No, it copies the deletion", "It prevents SQL"], answer: 2, exp: "The replica faithfully repeats the delete." },
  { id: 'cld-q63', topic: 'cld-l13', q: "Cheapest strategy?", options: ["Two active regions", "Backup and restore", "Warm standby", "Triple active"], answer: 1, exp: "Nothing runs in the second place until you need it, so it costs little." },
  { id: 'cld-q64', topic: 'cld-l13', q: "Across zones guards against?", options: ["A facility failing", "A deleted table", "A wrong formula", "Expired passwords"], answer: 0, exp: "Zones are separate facilities within a region." },
  { id: 'cld-q65', topic: 'cld-l13', q: "A recovery plan must be?", options: ["Tested", "Secret from all", "Written once and forgotten", "Free"], answer: 0, exp: "Only a rehearsal shows what is missing and how long it takes." },
];

export const flashcards = [
  { id: 'cld-f49', topic: 'cld-l13', front: "RTO?", back: "Downtime limit." },
  { id: 'cld-f50', topic: 'cld-l13', front: "RPO?", back: "Loss limit." },
  { id: 'cld-f51', topic: 'cld-l13', front: "Warm standby?", back: "Ready but smaller." },
  { id: 'cld-f52', topic: 'cld-l13', front: "Backup?", back: "Separate copy." },
];
