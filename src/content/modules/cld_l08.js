export const note = `
# React to events

**In simple words:** Run a small piece of code when something happens.

## The ChaiKart example

Check each courier file the moment it lands.

## 1. Flow

~~~text
file arrives -> event -> function -> check -> move or reject
~~~

## 2. Functions

Azure Functions, AWS Lambda and Google Cloud Run functions. You pay per execution and resources used.

## 3. Delivery

Events may arrive more than once and out of order. Make the handler idempotent.

## 4. Failures

Configure retries and a dead letter place, then alert.

## 5. Limits

Time, memory and concurrency. A burst of a thousand files can overload a database; buffer with a queue.

## In more depth

**Cold starts.** A function that has not run for a while may take longer to start. It rarely matters for files, and can for user requests.

**Correlation id.** Carry one id from event to log so a single file can be traced through the steps.

**Reconcile.** Events can be missed through misconfiguration. A daily job that compares files landed with files processed catches it.

## Common mistakes

- Long transformations inside a function.
- Writing the output back into the folder that triggers it, causing a loop.

## Interview tip

Describe duplicate and failed events.
`;

export const questions = [
  { id: 'cld-q36', topic: 'cld-l08', q: "A function runs?", options: ["All day", "When triggered by an event", "Only yearly", "Only by hand"], answer: 1, exp: "Nothing runs, or is billed per execution, until an event arrives." },
  { id: 'cld-q37', topic: 'cld-l08', q: "Events may be?", options: ["Always exactly once in order", "Delivered more than once", "Never delivered twice", "Encrypted code"], answer: 1, exp: "Delivery is usually at least once, so handlers must tolerate repeats." },
  { id: 'cld-q38', topic: 'cld-l08', q: "Writing output into the trigger folder causes?", options: ["A loop", "Faster runs", "Nothing", "A backup"], answer: 0, exp: "The new file raises another event, which writes another file." },
  { id: 'cld-q39', topic: 'cld-l08', q: "A burst of files is buffered by?", options: ["A dashboard", "A bigger name", "A role", "A queue"], answer: 3, exp: "Work waits in the queue and is processed at a safe rate." },
  { id: 'cld-q40', topic: 'cld-l08', q: "Long heavy transforms belong?", options: ["In the function always", "In the event", "In a cluster or warehouse job", "In DNS"], answer: 2, exp: "Functions have time and memory limits; bigger engines do not share them." },
];

export const flashcards = [
  { id: 'cld-f29', topic: 'cld-l08', front: "Event?", back: "Something happened." },
  { id: 'cld-f30', topic: 'cld-l08', front: "Function?", back: "Small code on demand." },
  { id: 'cld-f31', topic: 'cld-l08', front: "Dead letter?", back: "Failed events." },
  { id: 'cld-f32', topic: 'cld-l08', front: "Queue?", back: "Absorbs bursts." },
];
