export const note = `
# Finding by words and by meaning

**In simple words:** Search engines match words; vector databases find similar meanings.

## The ChaiKart example

A customer types "writing thing" and should see pens.

## 1. Inverted index

For each word, a list of documents containing it. Text is lowercased, split and reduced to word roots. Results are ranked by relevance. Examples: Elasticsearch, OpenSearch.

## 2. Vectors

A model turns text into a list of numbers called an **embedding**. Similar meanings lie close together.

## 3. Nearest neighbours

Searching every vector is slow, so approximate indexes trade a little accuracy for speed.

## 4. Hybrid

Combine word and vector search, then filter by price or stock.

## 5. Upkeep

The index is a derived copy. Rebuild it when the source or the embedding model changes.

## In more depth

**Relevance.** Keyword ranking commonly rewards words that appear often in a document but rarely across all of them.

**Chunking.** Long documents are split before embedding, since one vector for a whole manual blurs its topics.

**Measure it.** Keep a list of real queries with expected results and check it after each change, or quality drifts unnoticed.

**Permissions** must be applied to search results as well as to the source.

## Common mistakes

- Using LIKE with a leading wildcard at scale.
- Treating the search index as the record.

## Interview tip

Give a query each method handles best.
`;

export const questions = [
  { id: 'nsq-q61', topic: 'nsq-l13', q: "An inverted index maps?", options: ["Documents to users", "Rows to disks", "Keys to passwords", "Words to documents"], answer: 3, exp: "It lists, for each word, where the word appears." },
  { id: 'nsq-q62', topic: 'nsq-l13', q: "An embedding is?", options: ["A backup", "A primary key", "A list of numbers representing meaning", "A CSV header"], answer: 2, exp: "Texts with similar meaning get nearby numbers." },
  { id: 'nsq-q63', topic: 'nsq-l13', q: "Approximate search trades?", options: ["Speed for nothing", "Some accuracy for speed", "Storage for errors", "All results"], answer: 1, exp: "It checks a promising subset, so it may miss the true nearest." },
  { id: 'nsq-q64', topic: 'nsq-l13', q: "Exact product code lookup suits?", options: ["Keyword search", "Only vectors", "Graph walk", "A dashboard"], answer: 0, exp: "An exact code must match exactly, not approximately." },
  { id: 'nsq-q65', topic: 'nsq-l13', q: "The search index should be?", options: ["Rebuildable from the source", "The only copy", "Edited by hand", "Never updated"], answer: 0, exp: "It is a derived copy that may need rebuilding." },
];

export const flashcards = [
  { id: 'nsq-f49', topic: 'nsq-l13', front: "Inverted index?", back: "Word to documents." },
  { id: 'nsq-f50', topic: 'nsq-l13', front: "Embedding?", back: "Meaning as numbers." },
  { id: 'nsq-f51', topic: 'nsq-l13', front: "Hybrid?", back: "Both methods." },
  { id: 'nsq-f52', topic: 'nsq-l13', front: "Derived?", back: "Rebuildable." },
];
