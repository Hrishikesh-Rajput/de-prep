export const note = `
# Handling failure

**In simple words:** Catch only what you can deal with, retry only what can succeed later, and let the rest fail loudly.

## The ChaiKart example

The nightly load hits one bad row and one network blip.

## 1. try, except, finally

~~~python
try:
    load(batch)
except ConnectionError:
    retry_later()
finally:
    connection.close()
~~~

## 2. Two kinds of error

| Transient | Permanent |
|---|---|
| network drop, timeout | bad data, wrong password |
| retry with backoff | fix it; set the row aside |

## 3. Bad rows

Send them to a **dead-letter** file with the reason, load the rest, and alert if too many fail.

## 4. Idempotency

A retry must not insert twice. Use a merge on the key, or replace the day's partition.

## 5. Raising good errors

Raise an error that says what was wrong and with which record. Define your own class, such as DataError, so callers can treat bad data differently from a broken network.

## 6. Backoff with jitter

Wait 1, 2, 4 seconds and add a little randomness, so many jobs do not retry at the same instant. Set a maximum number of tries.

## 7. Partial failure

If half a batch is written and the rest fails, use a transaction, or make the next run replace the whole batch.

## 8. Going deeper: Exception chaining

When translating an error, write raise DataError("bad row") from err, so the original cause stays in the traceback. Catch errors at the level that can act: a low-level function rarely knows whether to skip, retry or stop.

Put a limit on total retry time as well as attempts, otherwise a nightly job can still be retrying when the next one starts.

## Common mistakes

- A bare except that hides every problem.
- Retrying for ever.

## Interview tip

Separate transient from permanent errors first, then talk about idempotency.
`;

export const questions = [
  { id: 'py-q16', topic: 'py-l04', q: "Which error is worth retrying?", options: ["A temporary network drop", "A misspelled column", "A wrong password", "A text value in a number column"], answer: 0, exp: "Correct answer: A temporary network drop." },
  { id: 'py-q17', topic: 'py-l04', q: "What is a dead-letter area?", options: ["A place for records that failed, with reasons", "A log of successes", "A backup server", "A deleted table"], answer: 0, exp: "Correct answer: A place for records that failed, with reasons." },
  { id: 'py-q18', topic: 'py-l04', q: "Why is a bare except risky?", options: ["It is slower", "It disables logging always", "It retries for ever", "It hides unexpected bugs"], answer: 3, exp: "Correct answer: It hides unexpected bugs." },
  { id: 'py-q19', topic: 'py-l04', q: "finally runs?", options: ["Only on success", "Only on error", "Whether or not there was an error", "Never with except"], answer: 2, exp: "Correct answer: Whether or not there was an error." },
  { id: 'py-q20', topic: 'py-l04', q: "Safe retries need?", options: ["Bigger files", "Idempotent writes", "No keys", "Manual typing"], answer: 1, exp: "Correct answer: Idempotent writes." },
];

export const flashcards = [
  { id: 'py-f13', topic: 'py-l04', front: "Transient error?", back: "May succeed if retried." },
  { id: 'py-f14', topic: 'py-l04', front: "Permanent error?", back: "Needs a fix, not a retry." },
  { id: 'py-f15', topic: 'py-l04', front: "Backoff?", back: "Wait longer each attempt." },
  { id: 'py-f16', topic: 'py-l04', front: "Idempotent?", back: "Running twice gives the same result." },
];
