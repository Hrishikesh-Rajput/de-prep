export const note = `
# Warehouse approaches

**In simple words:** Inmon builds one normalized central warehouse first. Kimball builds star schemas process by process, joined by shared dimensions.

## The ChaiKart example

ChaiKart wants sales reports now, and stock and delivery reports later.

## 1. The two approaches

| | Inmon | Kimball |
|---|---|---|
| Direction | top-down | bottom-up |
| Centre | normalized enterprise warehouse | dimensional data marts |
| Data marts | built from the centre | are the warehouse |
| First delivery | slower | faster |
| Strength | one integrated source | easy to query, grows step by step |

## 2. The bus matrix

| Process | Date | Customer | Product | Rider |
|---|---|---|---|---|
| Sales | yes | yes | yes | no |
| Stock | yes | no | yes | no |
| Delivery | yes | yes | no | yes |

Each row is a fact table. Each column is a dimension that must be **conformed** wherever it says yes. It is the plan that stops marts becoming islands.

## 3. In practice

Many teams mix them: cleaned, integrated tables first, then star schemas for reporting. Layered lake designs often follow the same idea.

## 4. Going deeper: Semantic layer

Conformed dimensions agree on the data; a semantic layer agrees on the calculations. It defines measures such as revenue and active customer once and serves them to every tool.

Whatever approach is chosen, deliver in slices that someone uses. A warehouse designed for two years before any report is read usually meets requirements that have already changed.

## Common mistakes

- Building each mart with its own customer list.
- Treating the choice as a religion.

## Interview tip

Name one situation that favours each approach.
`;

export const questions = [
  { id: 'dm-q46', topic: 'dm-l10', q: "Which approach starts with a normalized enterprise warehouse?", options: ["Kimball", "Data Vault only", "Inmon", "OLTP"], answer: 2, exp: "It is top-down." },
  { id: 'dm-q47', topic: 'dm-l10', q: "Kimball's warehouse is built from?", options: ["One giant flat file", "Dimensional marts with conformed dimensions", "Only views on OLTP", "Graph nodes"], answer: 1, exp: "Process by process." },
  { id: 'dm-q48', topic: 'dm-l10', q: "In a bus matrix, rows are?", options: ["Business processes", "Servers", "Users", "Indexes"], answer: 0, exp: "Columns are dimensions." },
  { id: 'dm-q49', topic: 'dm-l10', q: "What does the bus matrix protect?", options: ["Dimensions staying shared across marts", "Passwords", "Disk space", "Network speed"], answer: 0, exp: "It shows where conforming is required." },
  { id: 'dm-q50', topic: 'dm-l10', q: "ChaiKart needs sales reports quickly. Which fits?", options: ["Model the whole company first", "No model at all", "A hierarchical database", "Kimball, one process first"], answer: 3, exp: "It delivers in steps." },
];

export const flashcards = [
  { id: 'dm-f37', topic: 'dm-l10', front: "Inmon?", back: "Top-down, normalized central warehouse." },
  { id: 'dm-f38', topic: 'dm-l10', front: "Kimball?", back: "Bottom-up, dimensional marts." },
  { id: 'dm-f39', topic: 'dm-l10', front: "Bus matrix?", back: "Processes against shared dimensions." },
  { id: 'dm-f40', topic: 'dm-l10', front: "Data mart?", back: "A subject area slice for a group of users." },
];
