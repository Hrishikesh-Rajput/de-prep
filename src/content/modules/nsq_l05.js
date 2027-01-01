export const note = `
# Graphs

**In simple words:** Store things and the connections between them, and follow the connections directly.

## The ChaiKart example

"People who bought what Asha bought also bought..."

## 1. Parts

| Part | Example |
|---|---|
| node | Asha, Pen |
| relationship | BOUGHT |
| property | qty = 5 |

## 2. A query (Cypher, used by Neo4j)

~~~text
MATCH (:Customer {name:'Asha'})-[:BOUGHT]->(p)<-[:BOUGHT]-(o)-[:BOUGHT]->(r)
WHERE NOT (:Customer {name:'Asha'})-[:BOUGHT]->(r)
RETURN r
~~~

## 3. When

Recommendations, fraud rings, networks, dependencies such as data lineage. For totals and reports a relational or columnar store is better.

## 4. Going deeper: Traversal cost

A traversal pays for the edges it visits, not for the size of the whole graph, which is why two or three hops from one customer stay fast. A node connected to millions of others, such as a very popular product, breaks that expectation.

Limit path length and filter early, and keep the graph as a derived copy that can be rebuilt from the system of record.

## 5. In more depth: Modeling a graph

Nouns become nodes, verbs become relationships and details become properties. Give relationships a direction and a clear name, such as BOUGHT or DELIVERED_TO.

When a relationship has its own connections, such as an order linking customer, products and rider, model it as a node.

A query anchors at a few starting nodes, found by an index, then walks outwards. Without an anchor it examines the whole graph.

Graph algorithms go beyond single queries: shortest path for delivery routes, and community detection for groups of suspicious accounts.

For a handful of fixed hops on modest data, a relational database with good indexes is often enough. Choose a graph store when paths are long, vary in length or are the main question.

ChaiKart looks for several accounts sharing one phone and one address.

## Common mistakes

- Using a graph for simple tabular reporting.
- Forgetting that very connected nodes are expensive.

## Interview tip

Count the joins the same question needs in SQL.
`;

export const questions = [
  { id: 'nsq-q21', topic: 'nsq-l05', q: "A graph database stores?", options: ["Only files", "Nodes and relationships", "Only keys", "Only columns"], answer: 1, exp: "Correct answer: Nodes and relationships." },
  { id: 'nsq-q22', topic: 'nsq-l05', q: "Best fit?", options: ["Following many connections", "Monthly sales totals", "Storing videos", "Simple logs"], answer: 0, exp: "Correct answer: Following many connections." },
  { id: 'nsq-q23', topic: 'nsq-l05', q: "BOUGHT is a?", options: ["Node", "Partition", "Database", "Relationship"], answer: 3, exp: "Correct answer: Relationship." },
  { id: 'nsq-q24', topic: 'nsq-l05', q: "Neo4j's query language?", options: ["HTML", "YAML", "Cypher", "CSS"], answer: 2, exp: "Correct answer: Cypher." },
  { id: 'nsq-q25', topic: 'nsq-l05', q: "Which is also naturally a graph?", options: ["A single CSV total", "A thermometer reading", "Data lineage", "A password"], answer: 2, exp: "Correct answer: Data lineage." },
];

export const flashcards = [
  { id: 'nsq-f17', topic: 'nsq-l05', front: "Node?", back: "A thing." },
  { id: 'nsq-f18', topic: 'nsq-l05', front: "Edge?", back: "A relationship." },
  { id: 'nsq-f19', topic: 'nsq-l05', front: "Property?", back: "A fact on either." },
  { id: 'nsq-f20', topic: 'nsq-l05', front: "Traversal?", back: "Following edges." },
];
