// Module 3: DBMS. Twelve lessons, all on the ChaiKart shop.
import { note as note01, questions as q01, flashcards as f01 } from './dbms_l01';
import { note as note02, questions as q02, flashcards as f02 } from './dbms_l02';
import { note as note03, questions as q03, flashcards as f03 } from './dbms_l03';
import { note as note04, questions as q04, flashcards as f04 } from './dbms_l04';
import { note as note05, questions as q05, flashcards as f05 } from './dbms_l05';
import { note as note06, questions as q06, flashcards as f06 } from './dbms_l06';
import { note as note07, questions as q07, flashcards as f07 } from './dbms_l07';
import { note as note08, questions as q08, flashcards as f08 } from './dbms_l08';
import { note as note09, questions as q09, flashcards as f09 } from './dbms_l09';
import { note as note10, questions as q10, flashcards as f10 } from './dbms_l10';
import { note as note11, questions as q11, flashcards as f11 } from './dbms_l11';
import { note as note12, questions as q12, flashcards as f12 } from './dbms_l12';

export const topics = [
  { id: 'dbms-l01', title: "DBMS and why files are not enough", level: 'Easy', mins: 13, note: note01 },
  { id: 'dbms-l02', title: "Three-schema architecture and data independence", level: 'Medium', mins: 14, note: note02 },
  { id: 'dbms-l03', title: "Data models", level: 'Easy', mins: 13, note: note03 },
  { id: 'dbms-l04', title: "The relational model", level: 'Easy', mins: 13, note: note04 },
  { id: 'dbms-l05', title: "Relational algebra", level: 'Medium', mins: 15, note: note05 },
  { id: 'dbms-l06', title: "Database languages: DDL, DML, DCL, TCL", level: 'Easy', mins: 12, note: note06 },
  { id: 'dbms-l07', title: "Functional dependencies and finding keys", level: 'Hard', mins: 15, note: note07 },
  { id: 'dbms-l08', title: "Fourth and fifth normal forms", level: 'Hard', mins: 14, note: note08 },
  { id: 'dbms-l09', title: "Schedules and serializability", level: 'Hard', mins: 15, note: note09 },
  { id: 'dbms-l10', title: "Concurrency control protocols", level: 'Hard', mins: 15, note: note10 },
  { id: 'dbms-l11', title: "Recovery: logs, undo, redo and checkpoints", level: 'Hard', mins: 15, note: note11 },
  { id: 'dbms-l12', title: "File organization, hashing and B+ trees", level: 'Medium', mins: 14, note: note12 },
];

export const questions = [...q01, ...q02, ...q03, ...q04, ...q05, ...q06, ...q07, ...q08, ...q09, ...q10, ...q11, ...q12];
export const flashcards = [...f01, ...f02, ...f03, ...f04, ...f05, ...f06, ...f07, ...f08, ...f09, ...f10, ...f11, ...f12];
