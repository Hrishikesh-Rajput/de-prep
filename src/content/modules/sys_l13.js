export const note = `
# A design answer in order

**In simple words:** Talk through the problem calmly in a fixed order.

## The ChaiKart example

"Design a daily sales dashboard."

## 1. Order of answer

| Step | About |
|---|---|
| clarify | users, freshness, volume, history |
| estimate | rate and storage |
| sketch | source to dashboard |
| detail | one or two hard parts |
| failure | reruns, duplicates, late data |
| operate | monitoring, cost, security |
| trade-offs | what you gave up |

## 2. Time

Do not spend half on drawing tools. Check with the interviewer what to go deeper on.

## 3. Say assumptions

"I assume next morning is fine."

## 4. Admit limits

Say what you would test or ask before deciding.

## 5. Close

Summarise the design in two sentences and name the next improvement.

## In more depth

**Clarifying questions worth asking:** Who uses it, how fresh must it be, how much data, how long to keep it, and what happens if it is wrong.

**Depth.** Pick one hard part, such as late or duplicate events, and explain it fully. That shows more than naming ten services.

**If you do not know,** say how you would find out: a small test, the documentation, or asking the team that owns the source.

## Common mistakes

- Starting with product names.
- Never mentioning failure.

## Interview tip

Practise aloud with a timer.
`;

export const questions = [
  { id: 'sys-q61', topic: 'sys-l13', q: "First step?", options: ["Name Kafka", "Draw servers", "Write code", "Clarify requirements"], answer: 3, exp: "The design depends on the answers." },
  { id: 'sys-q62', topic: 'sys-l13', q: "Which is often forgotten?", options: ["The greeting", "The company name", "Failure handling", "The font"], answer: 2, exp: "Candidates often describe only the path where everything works." },
  { id: 'sys-q63', topic: 'sys-l13', q: "State assumptions to?", options: ["Hide gaps", "Let the interviewer correct them", "Waste time", "Avoid design"], answer: 1, exp: "A wrong assumption is corrected early rather than at the end." },
  { id: 'sys-q64', topic: 'sys-l13', q: "Near the end?", options: ["Summarise and name an improvement", "Stop abruptly", "Start again", "Delete the sketch"], answer: 0, exp: "It shows you can judge your own design." },
  { id: 'sys-q65', topic: 'sys-l13', q: "Trade-offs show?", options: ["Judgement", "Indecision", "Lack of knowledge", "Nothing"], answer: 0, exp: "Naming what you gave up shows why you chose." },
];

export const flashcards = [
  { id: 'sys-f49', topic: 'sys-l13', front: "Clarify?", back: "Users and freshness." },
  { id: 'sys-f50', topic: 'sys-l13', front: "Estimate?", back: "Rate and size." },
  { id: 'sys-f51', topic: 'sys-l13', front: "Failure?", back: "Rerun and duplicates." },
  { id: 'sys-f52', topic: 'sys-l13', front: "Close?", back: "Summary and next step." },
];
