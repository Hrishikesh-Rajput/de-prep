// Module 10. All lessons use the ChaiKart shop.
import { note as note_stm01, questions as q_stm01, flashcards as f_stm01 } from './stm_l01';
import { note as note_stm02, questions as q_stm02, flashcards as f_stm02 } from './stm_l02';
import { note as note_stm03, questions as q_stm03, flashcards as f_stm03 } from './stm_l03';
import { note as note_stm04, questions as q_stm04, flashcards as f_stm04 } from './stm_l04';
import { note as note_stm05, questions as q_stm05, flashcards as f_stm05 } from './stm_l05';
import { note as note_stm06, questions as q_stm06, flashcards as f_stm06 } from './stm_l06';
import { note as note_stm07, questions as q_stm07, flashcards as f_stm07 } from './stm_l07';
import { note as note_stm08, questions as q_stm08, flashcards as f_stm08 } from './stm_l08';
import { note as note_stm09, questions as q_stm09, flashcards as f_stm09 } from './stm_l09';
import { note as note_stm10, questions as q_stm10, flashcards as f_stm10 } from './stm_l10';
import { note as note_stm11, questions as q_stm11, flashcards as f_stm11 } from './stm_l11';
import { note as note_stm12, questions as q_stm12, flashcards as f_stm12 } from './stm_l12';
import { note as note_stm13, questions as q_stm13, flashcards as f_stm13 } from './stm_l13';
import { note as note_stm14, questions as q_stm14, flashcards as f_stm14 } from './stm_l14';

export const topics = [
  { id: 'stm-l01', title: "Kafka topics and partitions", level: 'Easy', mins: 8, note: note_stm01 },
  { id: 'stm-l02', title: "Offsets and delivery guarantees", level: 'Hard', mins: 8, note: note_stm02 },
  { id: 'stm-l03', title: "Consumer groups and rebalancing", level: 'Medium', mins: 8, note: note_stm03 },
  { id: 'stm-l04', title: "Event time and late data", level: 'Medium', mins: 8, note: note_stm04 },
  { id: 'stm-l05', title: "Watermarks", level: 'Hard', mins: 8, note: note_stm05 },
  { id: 'stm-l06', title: "Producers in depth", level: 'Medium', mins: 7, note: note_stm06 },
  { id: 'stm-l07', title: "Replication and durability", level: 'Hard', mins: 8, note: note_stm07 },
  { id: 'stm-l08', title: "Schema registry and evolution", level: 'Medium', mins: 7, note: note_stm08 },
  { id: 'stm-l09', title: "Kafka Connect and Debezium", level: 'Medium', mins: 8, note: note_stm09 },
  { id: 'stm-l10', title: "Stream joins and windows", level: 'Hard', mins: 7, note: note_stm10 },
  { id: 'stm-l11', title: "State and checkpoints", level: 'Hard', mins: 7, note: note_stm11 },
  { id: 'stm-l12', title: "Flink basics", level: 'Medium', mins: 8, note: note_stm12 },
  { id: 'stm-l13', title: "Event Hubs, Kinesis and Pub/Sub", level: 'Easy', mins: 7, note: note_stm13 },
  { id: 'stm-l14', title: "Lambda and Kappa architectures", level: 'Medium', mins: 7, note: note_stm14 },
];

export const questions = [...q_stm06, ...q_stm07, ...q_stm08, ...q_stm09, ...q_stm10, ...q_stm11, ...q_stm12, ...q_stm13, ...q_stm14, ...q_stm01, ...q_stm02, ...q_stm03, ...q_stm04, ...q_stm05];
export const flashcards = [...f_stm06, ...f_stm07, ...f_stm08, ...f_stm09, ...f_stm10, ...f_stm11, ...f_stm12, ...f_stm13, ...f_stm14, ...f_stm01, ...f_stm02, ...f_stm03, ...f_stm04, ...f_stm05];
