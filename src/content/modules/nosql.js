// Module 13. All lessons use the ChaiKart shop.
import { note as note_nsq01, questions as q_nsq01, flashcards as f_nsq01 } from './nsq_l01';
import { note as note_nsq02, questions as q_nsq02, flashcards as f_nsq02 } from './nsq_l02';
import { note as note_nsq03, questions as q_nsq03, flashcards as f_nsq03 } from './nsq_l03';
import { note as note_nsq04, questions as q_nsq04, flashcards as f_nsq04 } from './nsq_l04';
import { note as note_nsq05, questions as q_nsq05, flashcards as f_nsq05 } from './nsq_l05';
import { note as note_nsq06, questions as q_nsq06, flashcards as f_nsq06 } from './nsq_l06';
import { note as note_nsq07, questions as q_nsq07, flashcards as f_nsq07 } from './nsq_l07';
import { note as note_nsq08, questions as q_nsq08, flashcards as f_nsq08 } from './nsq_l08';
import { note as note_nsq09, questions as q_nsq09, flashcards as f_nsq09 } from './nsq_l09';
import { note as note_nsq10, questions as q_nsq10, flashcards as f_nsq10 } from './nsq_l10';
import { note as note_nsq11, questions as q_nsq11, flashcards as f_nsq11 } from './nsq_l11';
import { note as note_nsq12, questions as q_nsq12, flashcards as f_nsq12 } from './nsq_l12';
import { note as note_nsq13, questions as q_nsq13, flashcards as f_nsq13 } from './nsq_l13';

export const topics = [
  { id: 'nsq-l01', title: "CAP theorem and consistency", level: 'Medium', mins: 8, note: note_nsq01 },
  { id: 'nsq-l02', title: "Key-value stores", level: 'Easy', mins: 8, note: note_nsq02 },
  { id: 'nsq-l03', title: "Document databases", level: 'Easy', mins: 8, note: note_nsq03 },
  { id: 'nsq-l04', title: "Wide-column databases", level: 'Hard', mins: 8, note: note_nsq04 },
  { id: 'nsq-l05', title: "Graph databases", level: 'Medium', mins: 8, note: note_nsq05 },
  { id: 'nsq-l06', title: "Choosing a database", level: 'Easy', mins: 7, note: note_nsq06 },
  { id: 'nsq-l07', title: "MongoDB queries and aggregation", level: 'Medium', mins: 7, note: note_nsq07 },
  { id: 'nsq-l08', title: "Redis data structures", level: 'Medium', mins: 7, note: note_nsq08 },
  { id: 'nsq-l09', title: "Cassandra data modeling", level: 'Hard', mins: 7, note: note_nsq09 },
  { id: 'nsq-l10', title: "DynamoDB keys and indexes", level: 'Hard', mins: 8, note: note_nsq10 },
  { id: 'nsq-l11', title: "Sharding and consistent hashing", level: 'Hard', mins: 7, note: note_nsq11 },
  { id: 'nsq-l12', title: "Replication and consensus", level: 'Hard', mins: 7, note: note_nsq12 },
  { id: 'nsq-l13', title: "Search and vector databases", level: 'Medium', mins: 8, note: note_nsq13 },
];

export const questions = [...q_nsq06, ...q_nsq07, ...q_nsq08, ...q_nsq09, ...q_nsq10, ...q_nsq11, ...q_nsq12, ...q_nsq13, ...q_nsq01, ...q_nsq02, ...q_nsq03, ...q_nsq04, ...q_nsq05];
export const flashcards = [...f_nsq06, ...f_nsq07, ...f_nsq08, ...f_nsq09, ...f_nsq10, ...f_nsq11, ...f_nsq12, ...f_nsq13, ...f_nsq01, ...f_nsq02, ...f_nsq03, ...f_nsq04, ...f_nsq05];
