export const note = `
# Orchestration and copying on Azure

**In simple words:** Build pipelines of activities that copy and transform data.

## The ChaiKart example

Copy yesterday's orders into the lake each night.

## 1. Words

| Word | Meaning |
|---|---|
| linked service | connection to a system |
| dataset | a table or folder in it |
| activity | one step |
| pipeline | activities with order |
| trigger | when it runs |
| integration runtime | where the work executes |

## 2. Copy activity

Moves data between many sources and sinks without code.

## 3. Parameters

A date parameter and expressions let one pipeline load any day.

## 4. On premises

A self-hosted integration runtime reaches systems inside your network.

## 5. Transform

Data flows, or call Databricks or SQL.

## 6. Practices

Keep definitions in Git, deploy between environments and monitor runs.

## In more depth

**Watermark loads.** Store the last loaded time, copy rows newer than it, then update it only after the copy succeeds.

**Failure paths.** An activity can have a route for failure, for example to log and notify. A pipeline may otherwise report success when a handled step failed, so check the final status you expect.

**Cost** comes from activity runs, data movement and data flow compute, so thousands of tiny copies add up.

**Microsoft Fabric.** Microsoft calls Fabric Data Factory the next generation, and new features arrive there first. No retirement date for Azure Data Factory had been announced as of late 2026.

## Common mistakes

- One pipeline per table instead of a parameterised one.
- Passwords in linked services instead of Key Vault.

## Interview tip

Explain linked service, dataset and pipeline.
`;

export const questions = [
  { id: 'cld-q31', topic: 'cld-l07', q: "A linked service is?", options: ["One step", "A connection to a system", "A schedule", "A report"], answer: 1, exp: "It stores how to connect to a source or destination." },
  { id: 'cld-q32', topic: 'cld-l07', q: "To reach an on premises database use?", options: ["A self-hosted integration runtime", "A bigger dataset", "A trigger only", "DNS alone"], answer: 0, exp: "The runtime inside your network can reach systems the cloud cannot." },
  { id: 'cld-q33', topic: 'cld-l07', q: "One pipeline for many tables uses?", options: ["Parameters", "Copies of the pipeline", "Manual runs", "New subscriptions"], answer: 0, exp: "One definition is reused with different values." },
  { id: 'cld-q34', topic: 'cld-l07', q: "A trigger decides?", options: ["Column types", "Who pays", "Storage tiers", "When a pipeline runs"], answer: 3, exp: "Triggers start runs by schedule or event." },
  { id: 'cld-q35', topic: 'cld-l07', q: "Secrets should come from?", options: ["The pipeline name", "The dataset title", "Key Vault", "A comment"], answer: 2, exp: "Key Vault holds them so definitions contain no passwords." },
];

export const flashcards = [
  { id: 'cld-f25', topic: 'cld-l07', front: "Linked service?", back: "Connection." },
  { id: 'cld-f26', topic: 'cld-l07', front: "Dataset?", back: "Data location." },
  { id: 'cld-f27', topic: 'cld-l07', front: "Activity?", back: "Step." },
  { id: 'cld-f28', topic: 'cld-l07', front: "IR?", back: "Execution place." },
];
