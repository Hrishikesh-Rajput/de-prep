export const note = `
# Getting data from an API

**In simple words:** Ask over HTTP, check the answer, and read page after page until there is no more.

## The ChaiKart example

The courier company has an API listing deliveries, 100 per page.

## 1. A careful request

~~~python
import requests
r = requests.get(url, params={"page": 1}, timeout=10)
r.raise_for_status()
data = r.json()
~~~

Always set a timeout. Without one a request can hang a job for ever.

## 2. Status codes

| Code | Meaning | Do |
|---|---|---|
| 200 | fine | continue |
| 401, 403 | not allowed | fix credentials, do not retry |
| 429 | too many requests | wait, then retry |
| 5xx | server failed | retry with backoff |

## 3. Pagination and secrets

Follow the next page or cursor until it is empty. Keep tokens in environment variables or a secret store, never in code.

## 4. HTTP methods

| Method | Meaning | Safe to repeat |
|---|---|---|
| GET | read | yes |
| PUT | replace | yes |
| POST | create or act | not necessarily |
| DELETE | remove | yes |

## 5. Sessions

requests.Session reuses the connection and shared headers, which is faster for many calls.

## 6. Incremental pulls

Ask only for records changed since the last successful run, and save that marker after the load succeeds. Overlap the window slightly and remove duplicates by id.

## 7. Going deeper: Being a good client

Send a clear User-Agent if the provider asks for it, respect the Retry-After header on a 429 and stay under the published limits.

Validate the response before trusting it: a 200 status can carry an error message or an HTML page. Save the raw body of failed pages for diagnosis, and record which page or cursor was last loaded so a restart continues.

## Common mistakes

- Reading only the first page.
- Retrying a POST that creates things without an idempotency key.

## Interview tip

Describe timeout, retry, pagination and secrets. That covers most questions.
`;

export const questions = [
  { id: 'py-q11', topic: 'py-l03', q: "Why set a timeout?", options: ["A stuck request must not hang the job", "It encrypts data", "It adds pages", "It changes the format"], answer: 0, exp: "Correct answer: A stuck request must not hang the job." },
  { id: 'py-q12', topic: 'py-l03', q: "HTTP 429 means?", options: ["Not found", "Success", "Bad password", "Too many requests"], answer: 3, exp: "Correct answer: Too many requests." },
  { id: 'py-q13', topic: 'py-l03', q: "Which should not be retried blindly?", options: ["503 unavailable", "429 rate limit", "A network timeout on a read", "401 unauthorised"], answer: 3, exp: "Correct answer: 401 unauthorised." },
  { id: 'py-q14', topic: 'py-l03', q: "Pagination means?", options: ["Results are encrypted", "Only one row returns", "Results come in several pages", "The API is offline"], answer: 2, exp: "Correct answer: Results come in several pages." },
  { id: 'py-q15', topic: 'py-l03', q: "Where should an API token live?", options: ["In the source file", "A secret store or environment variable", "In the log", "In the URL in Git"], answer: 1, exp: "Correct answer: A secret store or environment variable." },
];

export const flashcards = [
  { id: 'py-f9', topic: 'py-l03', front: "Timeout?", back: "Always set one." },
  { id: 'py-f10', topic: 'py-l03', front: "429?", back: "Back off and retry." },
  { id: 'py-f11', topic: 'py-l03', front: "Pagination?", back: "Loop until no next page." },
  { id: 'py-f12', topic: 'py-l03', front: "Secrets?", back: "Never in code or logs." },
];
