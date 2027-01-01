export const note = `
# Assume it will break

**In simple words:** For each part, ask what happens when it fails and how you recover.

## The ChaiKart example

The payment service is slow on sale day.

## 1. Patterns

| Pattern | Effect |
|---|---|
| timeout | do not wait for ever |
| retry with backoff | survive blips |
| circuit breaker | stop calling a failing service for a while |
| queue | absorb and delay |
| idempotency key | repeat safely |
| fallback | reduced but working |

## 2. Cascades

Retries without limits multiply load and take down healthy parts.

## 3. Graceful degradation

Show yesterday's recommendations rather than an error page.

## 4. Detect and recover

Monitoring, runbooks and rehearsals.

## 5. Accept some loss deliberately

Decide which data may be delayed or dropped and which never.

## In more depth

**Timeouts add up.** If each of five calls may wait three seconds, the user may wait fifteen. Give the whole request a time budget.

**Bulkheads** keep separate pools for separate dependencies, so a slow payment service cannot use every worker.

**Jitter,** a random part in the retry delay, stops thousands of clients returning at the same instant.

**Rehearse** by turning a dependency off in test and watching.

## Common mistakes

- Retrying instantly and for ever.
- No timeout.

## Interview tip

Fail one box of your diagram and talk through it.
`;

export const questions = [
  { id: 'sys-q56', topic: 'sys-l12', q: "A circuit breaker does what?", options: ["Cuts power", "Deletes data", "Stops calls to a failing service for a while", "Adds retries for ever"], answer: 2, exp: "It gives the failing service time and frees your workers." },
  { id: 'sys-q57', topic: 'sys-l12', q: "Unlimited retries cause?", options: ["Safety", "Faster recovery", "Cascading overload", "No load"], answer: 2, exp: "Retries multiply traffic on a service already struggling." },
  { id: 'sys-q58', topic: 'sys-l12', q: "Graceful degradation?", options: ["Total shutdown", "Reduced service instead of failure", "Slower logging", "Data loss always"], answer: 1, exp: "Users still get the core function." },
  { id: 'sys-q59', topic: 'sys-l12', q: "Repeat safely with?", options: ["An idempotency key", "A random id each try", "No id", "Longer names"], answer: 0, exp: "The receiver recognises the repeat and does it once." },
  { id: 'sys-q60', topic: 'sys-l12', q: "Every remote call needs?", options: ["A dashboard", "A new table", "A partition", "A timeout"], answer: 3, exp: "Without one, a hung call holds a worker indefinitely." },
];

export const flashcards = [
  { id: 'sys-f45', topic: 'sys-l12', front: "Timeout?", back: "Give up in time." },
  { id: 'sys-f46', topic: 'sys-l12', front: "Backoff?", back: "Wait longer." },
  { id: 'sys-f47', topic: 'sys-l12', front: "Breaker?", back: "Pause calls." },
  { id: 'sys-f48', topic: 'sys-l12', front: "Fallback?", back: "Plan B." },
];
