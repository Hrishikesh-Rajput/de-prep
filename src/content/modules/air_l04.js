export const note = `
# When tasks fail

**In simple words:** Retry what may recover, alert a person when it does not, and make reruns safe.

## The ChaiKart example

The courier API is down for two minutes at 01:00.

## 1. Settings

~~~python
@task(retries=3, retry_delay=timedelta(minutes=5))
def fetch_deliveries(): ...
~~~

Backoff can be made exponential. A timeout stops a stuck task.

## 2. Alerts

Use failure callbacks or notifiers. Alert on things that need action: failure, lateness, missing data.

## 3. Repair

Clear the failed task to run it and what follows again, without repeating the successful part.

## 4. Going deeper: Trigger rules

By default a task runs when all upstream tasks succeed. Other rules allow a cleanup or alert task to run when something failed, or after all have finished whatever the result.

Take care that a final successful cleanup task does not make a failed run look successful. Check how the run state is decided from its last tasks.

## 5. In more depth: Designing for operations

Decide for each task: how many retries, how long to wait, how long it may run, and who is told when it finally fails. Put common values in default settings and override where a task differs.

Distinguish **failed** from **late**. A job that is still running at 06:00 has not failed, yet the report is missing. Alert on expected completion time as well as on errors.

A useful alert names the DAG, task, date, error and the link to the log, and says what to do first. Write that as a short runbook.

Before rerunning, ask whether the failed task wrote part of its output. If it loads inside a transaction or replaces a partition, rerunning is safe without cleanup.

ChaiKart retries API calls three times, but never retries a data check: bad data stays bad.

## Common mistakes

- Retrying bad data: it fails the same way.
- So many alerts that all are ignored.

## Interview tip

Describe one failure, its retry, its alert and its safe rerun.
`;

export const questions = [
  { id: 'air-q16', topic: 'air-l04', q: "Retries help with?", options: ["Temporary failures", "Wrong logic", "Bad column names", "Missing permissions"], answer: 0, exp: "Correct answer: Temporary failures." },
  { id: 'air-q17', topic: 'air-l04', q: "Exponential backoff?", options: ["Waits grow between attempts", "Retries instantly for ever", "Skips the task", "Adds workers"], answer: 0, exp: "Correct answer: Waits grow between attempts." },
  { id: 'air-q18', topic: 'air-l04', q: "After fixing, how to rerun part of a run?", options: ["Delete Airflow", "Create a new company", "Rename the DAG", "Clear the failed task"], answer: 3, exp: "Correct answer: Clear the failed task." },
  { id: 'air-q19', topic: 'air-l04', q: "Too many alerts cause?", options: ["Faster runs", "Better data", "Important ones to be ignored", "Nothing"], answer: 2, exp: "Correct answer: Important ones to be ignored." },
  { id: 'air-q20', topic: 'air-l04', q: "A task timeout?", options: ["Makes it run twice", "Stops a stuck task", "Removes logs", "Disables the DAG"], answer: 1, exp: "Correct answer: Stops a stuck task." },
];

export const flashcards = [
  { id: 'air-f13', topic: 'air-l04', front: "retries?", back: "Automatic attempts." },
  { id: 'air-f14', topic: 'air-l04', front: "retry_delay?", back: "Wait between them." },
  { id: 'air-f15', topic: 'air-l04', front: "Clear?", back: "Rerun from a task." },
  { id: 'air-f16', topic: 'air-l04', front: "Good alert?", back: "Actionable." },
];
