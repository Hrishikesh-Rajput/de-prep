export const note = `
# Cloud event services

**In simple words:** Each cloud offers a managed stream so you do not run brokers.

## The ChaiKart example

ChaiKart is on Azure.

## 1. Comparison

| Service | Cloud | Unit of scale |
|---|---|---|
| Event Hubs | Azure | partitions and throughput units |
| Kinesis Data Streams | AWS | shards |
| Pub/Sub | Google | managed, no partitions to size |

## 2. Shared ideas

Retention, consumer position, at least once delivery and ordering within a partition or key.

## 3. Kafka compatibility

Event Hubs offers a Kafka compatible endpoint on the Standard tier and higher, not on Basic, so many Kafka clients work with configuration changes. Not every Kafka feature is available.

## 4. Choosing

Follow your cloud, needed features and team skills.

## 5. Limits

Each has quotas on message size and rate; throttling appears when exceeded.

## In more depth

**Capture to storage.** These services can write events to object storage automatically, or through a small consumer, giving an archive for replay and batch work.

**Retention limits differ** by service and tier. If you need to replay last month, plan the archive rather than relying on the stream.

**Partition count** limits how many consumers in a group work in parallel. Changing it later can change which partition a key goes to.

## Common mistakes

- Assuming identical behaviour.
- Sizing for average instead of peak.

## Interview tip

Map Kafka words to one cloud service.
`;

export const questions = [
  { id: 'stm-q61', topic: 'stm-l13', q: "Azure's event stream service?", options: ["Kinesis", "Pub/Sub", "S3", "Event Hubs"], answer: 3, exp: "Event Hubs is Azure's managed event stream." },
  { id: 'stm-q62', topic: 'stm-l13', q: "Kinesis scales by?", options: ["Warehouses", "Slots", "Shards", "Volumes"], answer: 2, exp: "A shard is the unit of capacity in Kinesis Data Streams." },
  { id: 'stm-q63', topic: 'stm-l13', q: "Event Hubs can be used by?", options: ["Only Excel", "Many Kafka clients", "No client", "Only AWS tools"], answer: 1, exp: "It exposes a Kafka compatible endpoint on Standard tier and higher." },
  { id: 'stm-q64', topic: 'stm-l13', q: "Exceeding a quota causes?", options: ["Throttling", "More retention", "Free capacity", "Schema change"], answer: 0, exp: "Requests above the limit are slowed or rejected." },
  { id: 'stm-q65', topic: 'stm-l13', q: "All three usually give?", options: ["At least once delivery", "Global ordering always", "No retention", "No consumers"], answer: 0, exp: "Each may redeliver a message, so consumers must cope." },
];

export const flashcards = [
  { id: 'stm-f49', topic: 'stm-l13', front: "Event Hubs?", back: "Azure." },
  { id: 'stm-f50', topic: 'stm-l13', front: "Kinesis?", back: "AWS." },
  { id: 'stm-f51', topic: 'stm-l13', front: "Pub/Sub?", back: "Google." },
  { id: 'stm-f52', topic: 'stm-l13', front: "Throttle?", back: "Quota reached." },
];
