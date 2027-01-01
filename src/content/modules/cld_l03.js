export const note = `
# Compute

**In simple words:** Choose how you rent processing: a machine, a cluster, or just a query.

## The ChaiKart example

The nightly job needs power for 20 minutes a day.

## 1. Choices

| Kind | You pay for | Fits |
|---|---|---|
| virtual machine | time it runs | custom software |
| containers | resources used | packaged services |
| serverless functions | executions | small event work |
| Spark cluster | nodes while up | large processing |
| serverless SQL | data read or compute used | ad hoc queries |

## 2. Scaling

**Scale up** is a bigger machine. **Scale out** is more machines. Autoscaling adjusts the number with load.

## 3. Job versus interactive

A job cluster starts for one run and stops. An interactive cluster stays for people and costs while idle.

## 4. Going deeper: Spot capacity

Spot machines use spare capacity at a lower price and can be taken back at short notice. They suit work that can be retried, such as many Spark tasks, while the driver should stay on regular capacity.

Cold start matters too: serverless and job clusters take time to begin, which is fine for a nightly job and poor for a user waiting on a screen.

## 5. In more depth: Sizing a job

Start from the work: data size, deadline and how parallel it is. A job that reads 50 GB and must finish in 20 minutes needs far less than its first guess if only three columns are used.

Memory-heavy work such as large joins suits memory-optimised machines; simple transformations suit general-purpose ones. Run the job, read the metrics and change one thing.

Containers package code so the same image runs locally and in the cloud. A container service can run it on a schedule without a cluster to manage, which suits small Python loads.

Functions have limits on run time and memory. They fit short reactions to events, not long transformations.

ChaiKart's file check is a function, its nightly load a container and its yearly rebuild a temporary Spark cluster.

## Common mistakes

- Leaving a cluster running all night.
- Using a large cluster for tiny data.

## Interview tip

Match the workload shape to the compute type.
`;

export const questions = [
  { id: 'cld-q11', topic: 'cld-l03', q: "Adding more machines is?", options: ["Scaling out", "Scaling up", "Caching", "Indexing"], answer: 0, exp: "Correct answer: Scaling out." },
  { id: 'cld-q12', topic: 'cld-l03', q: "A job cluster?", options: ["Runs for ever", "Stores backups", "Is a single file", "Starts for a run and then stops"], answer: 3, exp: "Correct answer: Starts for a run and then stops." },
  { id: 'cld-q13', topic: 'cld-l03', q: "Small code run on each file arrival fits?", options: ["A 100-node cluster", "A data warehouse only", "An archive tier", "A serverless function"], answer: 3, exp: "Correct answer: A serverless function." },
  { id: 'cld-q14', topic: 'cld-l03', q: "Idle interactive clusters?", options: ["Are free", "Delete data", "Still cost money", "Speed up storage"], answer: 2, exp: "Correct answer: Still cost money." },
  { id: 'cld-q15', topic: 'cld-l03', q: "Which setting adjusts node count with load?", options: ["Vacuum", "Autoscaling", "Clustering keys", "Lifecycle"], answer: 1, exp: "Correct answer: Autoscaling." },
];

export const flashcards = [
  { id: 'cld-f9', topic: 'cld-l03', front: "Scale up?", back: "Bigger machine." },
  { id: 'cld-f10', topic: 'cld-l03', front: "Scale out?", back: "More machines." },
  { id: 'cld-f11', topic: 'cld-l03', front: "Serverless?", back: "No machines to manage." },
  { id: 'cld-f12', topic: 'cld-l03', front: "Auto-terminate?", back: "Stops idle clusters." },
];
