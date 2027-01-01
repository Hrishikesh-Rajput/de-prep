export const note = `
# CAP

**In simple words:** When the network between copies breaks, you must choose between answering everyone and answering correctly.

## The ChaiKart example

Stock is kept in Pune and Delhi. The link between them fails. One pen is left.

## 1. The three letters

| Letter | Meaning |
|---|---|
| Consistency | every read sees the latest write |
| Availability | every request to a working node gets a response |
| Partition tolerance | keeps working despite lost messages between nodes |

Partitions happen, so during one a system chooses **consistency or availability**.

## 2. Consistency levels

**Strong**: readers see the latest. **Eventual**: copies agree after a while. Many databases let you tune this per request.

With N copies, writing to W and reading from R gives overlap when R + W > N.

## 3. Going deeper: Latency without a partition

Even when the network is healthy, waiting for more copies to answer makes requests slower. This trade between latency and consistency is described by an extension of CAP called PACELC.

Read-your-own-writes is a useful middle guarantee: Asha should see the change she just made, even if others see it a moment later.

## 4. In more depth: Quorums by example

With three copies, writing to two and reading from two guarantees that at least one copy read has the latest write. Writing to one and reading from one is faster and may return old data.

When copies disagree, a rule decides. "Last write wins" uses timestamps and can silently discard a concurrent change. Other systems keep both versions and let the application merge them.

Consistency can be chosen per operation: a payment asks for the strongest available, a product page accepts older data.

ACID and CAP answer different questions. ACID is about a transaction being all or nothing and keeping rules; CAP is about what distributed copies do when they cannot talk.

ChaiKart lets the product page be a few seconds old, but confirms the last item of stock against the primary.

## Common mistakes

- "Pick any two" as if partitions were optional.
- Confusing CAP consistency with the C in ACID.

## Interview tip

Give one case where stale data is fine and one where it is not.
`;

export const questions = [
  { id: 'nsq-q1', topic: 'nsq-l01', q: "During a network partition you trade off?", options: ["Consistency and availability", "Cost and colour", "Rows and columns", "CPU and disk"], answer: 0, exp: "Correct answer: Consistency and availability." },
  { id: 'nsq-q2', topic: 'nsq-l01', q: "Eventual consistency means?", options: ["Copies never agree", "Reads are always newest", "Writes are rejected", "Copies converge after a while"], answer: 3, exp: "Correct answer: Copies converge after a while." },
  { id: 'nsq-q3', topic: 'nsq-l01', q: "N = 3, W = 2, R = 2?", options: ["No overlap", "No copies", "Reads and writes overlap", "Only one node"], answer: 2, exp: "Correct answer: Reads and writes overlap." },
  { id: 'nsq-q4', topic: 'nsq-l01', q: "Where is stale data usually acceptable?", options: ["A bank balance before a withdrawal", "A product view counter", "The last item in stock at payment", "A password change check"], answer: 1, exp: "Correct answer: A product view counter." },
  { id: 'nsq-q5', topic: 'nsq-l01', q: "CAP's C means?", options: ["Rules such as foreign keys", "Latest write is visible", "Compression", "Column order"], answer: 1, exp: "Correct answer: Latest write is visible." },
];

export const flashcards = [
  { id: 'nsq-f1', topic: 'nsq-l01', front: "CAP?", back: "Consistency, availability, partition tolerance." },
  { id: 'nsq-f2', topic: 'nsq-l01', front: "Strong?", back: "Always latest." },
  { id: 'nsq-f3', topic: 'nsq-l01', front: "Eventual?", back: "Converges later." },
  { id: 'nsq-f4', topic: 'nsq-l01', front: "Quorum?", back: "R + W > N." },
];
