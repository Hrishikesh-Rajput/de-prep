export const note = `
# Cost

**In simple words:** You pay for what runs, what is stored and what is moved. Look at the bill by cause.

## The ChaiKart example

The bill doubled in one month.

## 1. Cost drivers

| Driver | Typical saving |
|---|---|
| compute time | auto-stop, right size, job clusters |
| storage | lifecycle tiers, vacuum old files |
| data scanned | partitioning, clustering, fewer columns |
| data transfer | keep in one region |

## 2. Controls

- Tag resources with owner and project.
- Set budgets and alerts. A budget warns; it does not by itself stop spending.
- Reserved capacity lowers the price for steady use.

## 3. Estimating

20 minutes a night on 4 nodes is about 40 node-hours a month. Left running all month it is about 2,900.

## 4. Going deeper: Unit cost

A total bill says little about efficiency. Track cost per pipeline run, per thousand orders or per report. A rising bill with rising orders may be healthy; a rising cost per order is not.

Review unused disks, old snapshots and forgotten test resources monthly. Small items that never stop add up.

## 5. In more depth: Estimating before building

Write down the main meters: hours of compute, gigabytes stored per month, gigabytes scanned and gigabytes leaving the region. Multiply each by the current price from the provider's calculator.

Then ask which figure grows with the business. Storage of raw history grows steadily; a dashboard scanning all history grows faster than the business does.

Commitments such as reservations lower the price of steady use and waste money if use falls. Commit only to the floor you are confident about.

Make cost visible to the people who can change it. A weekly figure per pipeline, beside its run time, changes behaviour more than a monthly total sent to finance.

ChaiKart found that keeping only needed columns in one report halved what it scanned.

## Common mistakes

- Optimising storage pennies while a cluster idles.
- No owner for resources.

## Interview tip

Do the node-hour arithmetic aloud.
`;

export const questions = [
  { id: 'cld-q21', topic: 'cld-l05', q: "4 nodes running a whole 30-day month is about?", options: ["120 node-hours", "2880 node-hours", "40 node-hours", "720 node-hours"], answer: 1, exp: "Correct answer: 2880 node-hours." },
  { id: 'cld-q22', topic: 'cld-l05', q: "A budget alert?", options: ["Warns about spending", "Always stops all resources", "Deletes data", "Lowers prices"], answer: 0, exp: "Correct answer: Warns about spending." },
  { id: 'cld-q23', topic: 'cld-l05', q: "Tags help to?", options: ["Encrypt files", "Speed queries", "Create backups", "See who and what causes cost"], answer: 3, exp: "Correct answer: See who and what causes cost." },
  { id: 'cld-q24', topic: 'cld-l05', q: "Reading fewer columns and partitions reduces?", options: ["Number of users", "Region count", "Data scanned cost", "Column names"], answer: 2, exp: "Correct answer: Data scanned cost." },
  { id: 'cld-q25', topic: 'cld-l05', q: "Best first saving for an idle cluster?", options: ["Bigger nodes", "More regions", "Auto-termination", "More copies"], answer: 2, exp: "Correct answer: Auto-termination." },
];

export const flashcards = [
  { id: 'cld-f17', topic: 'cld-l05', front: "Compute saving?", back: "Stop idle machines." },
  { id: 'cld-f18', topic: 'cld-l05', front: "Storage saving?", back: "Tiers and cleanup." },
  { id: 'cld-f19', topic: 'cld-l05', front: "Scan saving?", back: "Prune data." },
  { id: 'cld-f20', topic: 'cld-l05', front: "Tag?", back: "Label for cost reporting." },
];
