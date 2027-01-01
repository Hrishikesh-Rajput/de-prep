export const note = `
# Surviving broker loss

**In simple words:** Each partition has copies on several brokers, one of them leading.

## The ChaiKart example

One of three brokers dies on sale day.

## 1. Leader and followers

Writes go to the leader; followers copy. The **in-sync replicas** are those keeping up.

## 2. A common setup

Replication factor 3, min.insync.replicas 2 and acks=all. One broker can fail and writes continue. With two down, writes are refused rather than risked.

## 3. Failover

A follower from the in-sync set becomes leader. Clients reconnect.

## 4. Unclean election

Allowing an out of date copy to lead restores service but loses messages. It is usually off.

## 5. Beyond one cluster

Mirroring to another region protects against losing a site, with some delay.

## In more depth

**What committed means.** Consumers see a message once the in-sync replicas have it, so they never read data that a failover could remove.

**Disks and sizing.** Replication factor 3 needs three times the storage and extra network traffic. Include it in capacity estimates.

**Rack awareness** places copies in different racks or zones so one power failure does not take all of them.

**Watch** under replicated partitions; it is the early warning that a second failure would hurt.

## Common mistakes

- Replication factor 1 for important data.
- min.insync.replicas of 1 while claiming no loss.

## Interview tip

Walk through losing one broker, then two.
`;

export const questions = [
  { id: 'stm-q31', topic: 'stm-l07', q: "Writes go to?", options: ["Any follower", "The leader", "The consumer", "Every broker separately"], answer: 1, exp: "Producers write to the leader and followers copy from it." },
  { id: 'stm-q32', topic: 'stm-l07', q: "RF 3, min ISR 2, one broker down?", options: ["Writes continue", "All stops", "Data is lost", "Topic deleted"], answer: 0, exp: "Two copies remain, which meets the minimum." },
  { id: 'stm-q33', topic: 'stm-l07', q: "Two of three down with that setup?", options: ["Writes with acks=all are refused", "Writes continue safely", "Data doubles", "Nothing changes"], answer: 0, exp: "Only one copy is in sync, below the minimum, so writes are rejected." },
  { id: 'stm-q34', topic: 'stm-l07', q: "Unclean leader election risks?", options: ["Slower reads only", "Extra copies", "Better order", "Losing messages"], answer: 3, exp: "The new leader may lack messages the old one had." },
  { id: 'stm-q35', topic: 'stm-l07', q: "Replication factor 1 means?", options: ["Three copies", "Automatic backup", "No extra copy", "Exactly once"], answer: 2, exp: "Losing that broker loses the partition's only copy." },
];

export const flashcards = [
  { id: 'stm-f25', topic: 'stm-l07', front: "Leader?", back: "Takes writes." },
  { id: 'stm-f26', topic: 'stm-l07', front: "ISR?", back: "Copies keeping up." },
  { id: 'stm-f27', topic: 'stm-l07', front: "min ISR?", back: "Needed to accept." },
  { id: 'stm-f28', topic: 'stm-l07', front: "Mirroring?", back: "Copy to another cluster." },
];
