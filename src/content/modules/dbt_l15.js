export const note = `
# Sending results back

**In simple words:** Push warehouse results into the tools people work in.

## The ChaiKart example

Customer spend tiers appear in the support tool.

## 1. Direction

ETL brings data into the warehouse. Reverse ETL copies modeled data out to a CRM, ad platform or app.

## 2. How

A tool or job reads a model, compares with what was last sent and calls the destination's API for changes only.

## 3. Care needed

APIs have rate limits and reject some rows. Record successes and failures.

## 4. Ownership of a field

Decide which system is the source. If both the warehouse and the user edit a field, they will fight.

## 5. Privacy

Sending data out widens who can see it. Send the minimum.

## In more depth

**Compared with a direct integration.** Writing from each app to each other app creates many links that disagree. Sending from the warehouse gives one definition of a tier for every tool.

**Timing.** These syncs are usually minutes to hours behind. Anything that must react during checkout should not depend on them.

**Deletes.** If a customer asks to be removed, the copies you sent must be removed too. Keep a list of where data goes.

## Common mistakes

- Resending everything each hour.
- Overwriting fields people maintain by hand.

## Interview tip

Give one use and its main risk.
`;

export const questions = [
  { id: 'dbt-q71', topic: 'dbt-l15', q: "Reverse ETL moves data?", options: ["From tools to warehouse only", "Between laptops", "Into Git", "From warehouse to operational tools"], answer: 3, exp: "It sends modeled results back to the systems people work in." },
  { id: 'dbt-q72', topic: 'dbt-l15', q: "Send?", options: ["Everything every minute", "Nothing", "Only changed records", "Passwords"], answer: 2, exp: "Sending only differences saves API calls and time." },
  { id: 'dbt-q73', topic: 'dbt-l15', q: "Destination APIs often have?", options: ["No errors", "Infinite speed", "Rate limits", "No fields"], answer: 2, exp: "APIs cap how many requests you may send in a period." },
  { id: 'dbt-q74', topic: 'dbt-l15', q: "Who wins on a shared field must be?", options: ["Random", "Decided in advance", "The last click always", "Ignored"], answer: 1, exp: "Otherwise two systems keep overwriting each other." },
  { id: 'dbt-q75', topic: 'dbt-l15', q: "Privacy rule?", options: ["Send the minimum", "Send all columns", "Publish openly", "Skip review"], answer: 0, exp: "Each extra copy widens who can see the data." },
];

export const flashcards = [
  { id: 'dbt-f57', topic: 'dbt-l15', front: "Reverse ETL?", back: "Warehouse to apps." },
  { id: 'dbt-f58', topic: 'dbt-l15', front: "Diff?", back: "Only changes." },
  { id: 'dbt-f59', topic: 'dbt-l15', front: "Source of field?", back: "One owner." },
  { id: 'dbt-f60', topic: 'dbt-l15', front: "Failures?", back: "Record and retry." },
];
