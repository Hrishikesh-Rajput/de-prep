export const note = `
# Caching

**In simple words:** If you will use a result again, keep it instead of computing it again.

## The ChaiKart example

The cleaned orders feed both the city report and the product report.

## 1. How

~~~python
clean.cache()
clean.count()      # the first action fills the cache
...
clean.unpersist()
~~~

cache() is lazy. For DataFrames it keeps data in memory and spills to disk if needed. persist() lets you choose the storage level.

## 2. When it helps

| Cache | Do not cache |
|---|---|
| reused several times | used once |
| expensive to build | cheap to re-read |
| fits reasonably in memory | far larger than the cluster |

## 3. Going deeper: Storage levels

Memory only is fast but recomputes partitions that do not fit. Memory and disk keeps the overflow on disk. Serialised forms save space at the cost of processor time.

Cache after the expensive cleaning and column selection, not before, so that less is stored. For a result needed by another job, write a table instead; a cache disappears with the application.

## Common mistakes

- Caching everything and pushing out useful data.
- Forgetting unpersist in long applications.

## Interview tip

Say what is recomputed without the cache.
`;

export const questions = [
  { id: 'spk-q31', topic: 'spk-l07', q: "cache() takes effect?", options: ["Immediately", "At the next action", "Never", "At import"], answer: 1, exp: "Correct answer: At the next action." },
  { id: 'spk-q32', topic: 'spk-l07', q: "When is caching useful?", options: ["The result is reused", "It is used once", "Data never changes hands", "The job has no actions"], answer: 0, exp: "Correct answer: The result is reused." },
  { id: 'spk-q33', topic: 'spk-l07', q: "What releases the cache?", options: ["unpersist()", "release_all()", "drop_table()", "collect()"], answer: 0, exp: "Correct answer: unpersist()." },
  { id: 'spk-q34', topic: 'spk-l07', q: "Default DataFrame cache when memory is short?", options: ["Fails at once", "Deletes the source", "Stops the driver", "Spills to disk"], answer: 3, exp: "Correct answer: Spills to disk." },
  { id: 'spk-q35', topic: 'spk-l07', q: "Risk of caching everything?", options: ["Faster results only", "No risk", "Useful data is evicted and memory fills", "Schema loss"], answer: 2, exp: "Correct answer: Useful data is evicted and memory fills." },
];

export const flashcards = [
  { id: 'spk-f25', topic: 'spk-l07', front: "cache?", back: "Keep for reuse." },
  { id: 'spk-f26', topic: 'spk-l07', front: "Lazy?", back: "Filled by an action." },
  { id: 'spk-f27', topic: 'spk-l07', front: "persist?", back: "Choose the storage level." },
  { id: 'spk-f28', topic: 'spk-l07', front: "unpersist?", back: "Free it." },
];
