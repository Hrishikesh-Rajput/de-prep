export const note = `
# Monitoring

**In simple words:** Know that the data is late or wrong before your users do.

## The ChaiKart example

The report is usually ready by 02:00. Today it is 03:00.

## 1. What to watch

| Signal | Example |
|---|---|
| success or failure | task states |
| freshness | newest row time |
| volume | rows compared with usual |
| duration | run time trend |
| quality | failed checks |
| cost | spend per run |

## 2. Targets

A **SLI** is a measure, a **SLO** the target ("ready by 02:00 on 99 percent of days"), a **SLA** a promise with consequences.

## 3. Response

Each alert needs an owner and a runbook. After an incident, fix the cause without blaming people.

## 4. Going deeper: Alert quality

Review alerts each month: which led to action, which were ignored, and which incidents had no alert. Remove or adjust accordingly.

A check that the pipeline ran at all should come from outside the pipeline, because a scheduler that has stopped cannot report its own silence.

## Common mistakes

- Alerting on everything.
- Monitoring jobs but not data.

## Interview tip

Define one SLO for a pipeline you know.
`;

export const questions = [
  { id: 'ops-q41', topic: 'ops-l09', q: "A SLO is?", options: ["A log file", "A cluster size", "A target for a measure", "A SQL join"], answer: 2, exp: "Correct answer: A target for a measure." },
  { id: 'ops-q42', topic: 'ops-l09', q: "Newest row time measures?", options: ["Volume", "Freshness", "Uniqueness", "Cost"], answer: 1, exp: "Correct answer: Freshness." },
  { id: 'ops-q43', topic: 'ops-l09', q: "A runbook gives?", options: ["Steps to handle an alert", "The payroll", "A schema diagram only", "Test data"], answer: 0, exp: "Correct answer: Steps to handle an alert." },
  { id: 'ops-q44', topic: 'ops-l09', q: "99 percent of 30 days allows about how many misses?", options: ["Ten", "Three", "Thirty", "Less than one"], answer: 3, exp: "Correct answer: Less than one." },
  { id: 'ops-q45', topic: 'ops-l09', q: "Why watch duration trends?", options: ["It fixes bugs", "It saves columns", "It replaces tests", "Slowness shows before failure"], answer: 3, exp: "Correct answer: Slowness shows before failure." },
];

export const flashcards = [
  { id: 'ops-f33', topic: 'ops-l09', front: "SLI?", back: "Measure." },
  { id: 'ops-f34', topic: 'ops-l09', front: "SLO?", back: "Target." },
  { id: 'ops-f35', topic: 'ops-l09', front: "SLA?", back: "Promise." },
  { id: 'ops-f36', topic: 'ops-l09', front: "Runbook?", back: "Response steps." },
];
