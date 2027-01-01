export const note = `
# Doing many things

**In simple words:** If you are waiting, overlap the waiting. If you are calculating, use more processors.

## The ChaiKart example

Fetch tracking status for 100 orders from the courier. Each call waits one second.

## 1. Two kinds of slow

| Kind | The program is | Use |
|---|---|---|
| I/O bound | waiting for network or disk | threads or asyncio |
| CPU bound | calculating | processes |

## 2. The GIL

In the standard CPython build, one thread at a time runs Python code. Threads still help with I/O, because waiting releases the lock. Newer versions offer an optional free-threaded build.

## 3. Threads

~~~python
from concurrent.futures import ThreadPoolExecutor

with ThreadPoolExecutor(max_workers=10) as pool:
    results = list(pool.map(fetch_status, order_ids))
~~~

ProcessPoolExecutor has the same shape for CPU work.

## 4. asyncio

One thread switches between many tasks whenever one awaits. It needs libraries that support it; a normal blocking call freezes everything.

## 5. Limits

Respect the API's rate limit. Bound the number of workers.

## 6. Shared data

Two threads updating one counter can lose updates. Return results from workers, or use a lock.

## 7. Going deeper: Failures inside a pool

An exception in a worker is raised when its result is read. With pool.map the first failure ends the iteration, so use submit with as_completed when you want to record each failure and continue.

Give every network call a timeout, or one stuck request keeps a worker busy for ever. Process pools copy data between processes, so send small inputs such as file paths.

## Common mistakes

- Threads for heavy calculation.
- A thousand workers against one small server.

## Interview tip

Ask first: is it waiting or computing?
`;

export const questions = [
  { id: 'py-q91', topic: 'py-l19', q: "Best for many slow API calls?", options: ["Threads or asyncio", "A single loop only", "More RAM", "A bigger file"], answer: 0, exp: "Correct answer: Threads or asyncio." },
  { id: 'py-q92', topic: 'py-l19', q: "Best for heavy calculation in pure Python?", options: ["Threads", "sleep", "print", "Processes"], answer: 3, exp: "Correct answer: Processes." },
  { id: 'py-q93', topic: 'py-l19', q: "100 calls of 1 second with 10 workers take about?", options: ["100 seconds", "1 second", "1000 seconds", "10 seconds"], answer: 3, exp: "Correct answer: 10 seconds." },
  { id: 'py-q94', topic: 'py-l19', q: "A blocking call inside asyncio?", options: ["Runs in parallel anyway", "Is impossible", "Stalls all tasks", "Speeds things up"], answer: 2, exp: "Correct answer: Stalls all tasks." },
  { id: 'py-q95', topic: 'py-l19', q: "Shared counter updated by threads risks?", options: ["Syntax errors", "Lost updates", "More accuracy", "Smaller files"], answer: 1, exp: "Correct answer: Lost updates." },
];

export const flashcards = [
  { id: 'py-f73', topic: 'py-l19', front: "I/O bound?", back: "Mostly waiting." },
  { id: 'py-f74', topic: 'py-l19', front: "CPU bound?", back: "Mostly computing." },
  { id: 'py-f75', topic: 'py-l19', front: "GIL?", back: "One thread runs Python code at a time in standard CPython." },
  { id: 'py-f76', topic: 'py-l19', front: "Pool?", back: "Fixed set of workers." },
];
