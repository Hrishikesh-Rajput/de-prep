export const note = `
# What is data engineering?

**In simple words:** A data engineer builds the plumbing that moves data from where it is created to where it is used, and makes sure it arrives on time and correct.

## The ChaiKart example

ChaiKart is our small online shop. Every sale is saved by the app. The owner, Kabir, wants to see yesterday's sales by city each morning. Nobody wants to copy rows by hand, so someone builds a pipeline that does it every night. That someone is the data engineer.

## 1. Who does what

| Role | Asks | At ChaiKart |
|---|---|---|
| **Software engineer** | How does the app work? | builds checkout |
| **Data engineer** | How does data get there reliably? | builds the nightly pipeline |
| **Data analyst** | What happened? | reports sales by city |
| **Data scientist** | What will happen? | predicts tomorrow's demand |
| **DBA** | Is the database healthy? | backups, access, performance |

## 2. What a data engineer does

- **Collect** data from apps, files and APIs.
- **Clean** it: remove duplicates, fix types, reject bad rows.
- **Model** it into tables people can understand.
- **Schedule and monitor** the jobs.
- **Protect** it: access control and backups.

## 3. What good looks like

| Quality | Meaning |
|---|---|
| Correct | numbers match the source |
| On time | ready before people need it |
| Repeatable | a rerun gives the same result |
| Observable | you know when it fails |

## 4. Going deeper: Skills and how the role grows

The daily work rests on SQL, one programming language, data modeling, and knowing how systems fail. Tools change often; these change slowly.

A beginner usually fixes and extends existing pipelines. A mid-level engineer designs new ones and owns their quality. A senior engineer decides what should not be built, agrees contracts with other teams and reduces cost. At ChaiKart, the first win is a report that is right every morning; the later win is that nobody has to ask whether it is right.

## Common mistakes

- Thinking the job is only writing SQL.
- Building a pipeline nobody monitors.
- Collecting data without asking what question it answers.

## Interview tip

"What does a data engineer do?" Answer: "Builds and runs reliable pipelines that turn raw data into trusted, usable data for analysts and applications."
`;

export const questions = [
  { id: 'fnd-q1', topic: 'fnd-l01', q: "Kabir needs yesterday's ChaiKart sales every morning. Who mainly builds the pipeline for it?", options: ["Data analyst", "Data engineer", "Data scientist", "Graphic designer"], answer: 1, exp: "Correct answer: Data engineer." },
  { id: 'fnd-q2', topic: 'fnd-l01', q: "Which question is typical for a data analyst?", options: ["What were sales by city last week?", "How do we move rows from the app every night?", "Is the server backup working?", "How do we build checkout?"], answer: 0, exp: "Correct answer: What were sales by city last week?." },
  { id: 'fnd-q3', topic: 'fnd-l01', q: "A pipeline gives the same result when rerun. Which quality is that?", options: ["Observable", "Fast", "Cheap", "Repeatable"], answer: 3, exp: "Correct answer: Repeatable." },
  { id: 'fnd-q4', topic: 'fnd-l01', q: "What is usually the first step of a pipeline?", options: ["Build the dashboard", "Train a model", "Collect data from its sources", "Archive the reports"], answer: 2, exp: "Correct answer: Collect data from its sources." },
  { id: 'fnd-q5', topic: 'fnd-l01', q: "ChaiKart's job failed and nobody noticed for a week. What was missing?", options: ["A bigger database", "Monitoring and alerts", "A new dashboard colour", "More columns"], answer: 1, exp: "Correct answer: Monitoring and alerts." },
];

export const flashcards = [
  { id: 'fnd-f1', topic: 'fnd-l01', front: "Data engineer in one line?", back: "Builds reliable pipelines that turn raw data into trusted data. At ChaiKart: app orders become the morning sales report." },
  { id: 'fnd-f2', topic: 'fnd-l01', front: "Analyst vs scientist?", back: "Analyst explains what happened. Scientist predicts what may happen." },
  { id: 'fnd-f3', topic: 'fnd-l01', front: "Four marks of a good pipeline?", back: "Correct, on time, repeatable, observable." },
  { id: 'fnd-f4', topic: 'fnd-l01', front: "What does a DBA look after?", back: "Database health: backups, access and performance." },
];
