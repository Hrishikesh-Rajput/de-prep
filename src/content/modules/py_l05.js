export const note = `
# Logging

**In simple words:** Write down what the job did so that someone can understand a failure later.

## The ChaiKart example

The 01:00 load failed. Nobody was awake. The log is the only witness.

## 1. The logging module

~~~python
import logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger(__name__)
log.info("loaded %d rows", count)
~~~

## 2. Levels

| Level | For |
|---|---|
| DEBUG | detail while developing |
| INFO | normal progress |
| WARNING | odd but continuing |
| ERROR | something failed |
| CRITICAL | the job cannot go on |

Use log.exception inside except to include the traceback.

## 3. What to include

Run date, source, row counts, duration and ids. Never passwords, tokens or full personal data.

## 4. Handlers

A handler decides where messages go: screen, file or a log service. Configure logging once, in the entry point, not inside library modules.

## 5. Structured logs

Logging key and value pairs, or JSON, lets you search by run id or table.

~~~python
log.info("stage=load table=orders rows=%d seconds=%.1f", n, secs)
~~~

## 6. Logs and metrics

Logs explain one event. Metrics, such as rows per run, show trends and drive alerts. Keep logs long enough to investigate, and rotate files so the disk does not fill.

## 7. Going deeper: Correlation

Give each run an id and include it in every message, so the lines of one run can be pulled out even when several run at once.

Log the start and end of each stage with counts. A missing end line shows where a killed process stopped, which an error message cannot do because the process never had the chance to write one.

## Common mistakes

- Using print in production jobs.
- Logging every row of a large load.

## Interview tip

Say which counts you log at each stage so that loss is visible.
`;

export const questions = [
  { id: 'py-q21', topic: 'py-l05', q: "Which level is for normal progress?", options: ["DEBUG", "INFO", "ERROR", "CRITICAL"], answer: 1, exp: "Correct answer: INFO." },
  { id: 'py-q22', topic: 'py-l05', q: "What must not be logged?", options: ["Passwords and tokens", "Row counts", "Run date", "Duration"], answer: 0, exp: "Correct answer: Passwords and tokens." },
  { id: 'py-q23', topic: 'py-l05', q: "log.exception adds?", options: ["A retry", "A new file", "Encryption", "The traceback"], answer: 3, exp: "Correct answer: The traceback." },
  { id: 'py-q24', topic: 'py-l05', q: "Why log row counts at each step?", options: ["To speed up queries", "To save disk", "To spot where rows were lost", "To replace tests"], answer: 2, exp: "Correct answer: To spot where rows were lost." },
  { id: 'py-q25', topic: 'py-l05', q: "Why prefer logging to print?", options: ["print cannot show text", "It is always faster", "Levels, timestamps and destinations", "It fixes errors"], answer: 2, exp: "Correct answer: Levels, timestamps and destinations." },
];

export const flashcards = [
  { id: 'py-f17', topic: 'py-l05', front: "INFO?", back: "Normal progress." },
  { id: 'py-f18', topic: 'py-l05', front: "ERROR?", back: "A failure." },
  { id: 'py-f19', topic: 'py-l05', front: "Useful fields?", back: "Time, run id, counts." },
  { id: 'py-f20', topic: 'py-l05', front: "Never log?", back: "Secrets and personal data." },
];
