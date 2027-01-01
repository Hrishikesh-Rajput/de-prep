// Module 1: Foundations. Twelve lessons, all on the ChaiKart shop.
import { note as note01, questions as q01, flashcards as f01 } from './fnd_l01';
import { note as note02, questions as q02, flashcards as f02 } from './fnd_l02';
import { note as note03, questions as q03, flashcards as f03 } from './fnd_l03';
import { note as note04, questions as q04, flashcards as f04 } from './fnd_l04';
import { note as note05, questions as q05, flashcards as f05 } from './fnd_l05';
import { note as note06, questions as q06, flashcards as f06 } from './fnd_l06';
import { note as note07, questions as q07, flashcards as f07 } from './fnd_l07';
import { note as note08, questions as q08, flashcards as f08 } from './fnd_l08';
import { note as note09, questions as q09, flashcards as f09 } from './fnd_l09';
import { note as note10, questions as q10, flashcards as f10 } from './fnd_l10';
import { note as note11, questions as q11, flashcards as f11 } from './fnd_l11';
import { note as note12, questions as q12, flashcards as f12 } from './fnd_l12';

export const topics = [
  { id: 'fnd-l01', title: "What is data engineering?", level: 'Easy', mins: 8, note: note01 },
  { id: 'fnd-l02', title: "The data lifecycle", level: 'Easy', mins: 8, note: note02 },
  { id: 'fnd-l03', title: "Structured, semi-structured and unstructured data", level: 'Easy', mins: 9, note: note03 },
  { id: 'fnd-l04', title: "File formats: CSV, JSON, Parquet, Avro", level: 'Medium', mins: 10, note: note04 },
  { id: 'fnd-l05', title: "OLTP and OLAP", level: 'Easy', mins: 9, note: note05 },
  { id: 'fnd-l06', title: "Databases, warehouses, lakes and lakehouses", level: 'Medium', mins: 10, note: note06 },
  { id: 'fnd-l07', title: "Batch and streaming", level: 'Medium', mins: 9, note: note07 },
  { id: 'fnd-l08', title: "ETL and ELT", level: 'Easy', mins: 9, note: note08 },
  { id: 'fnd-l09', title: "Data ingestion: files, APIs and change capture", level: 'Medium', mins: 10, note: note09 },
  { id: 'fnd-l10', title: "Distributed systems basics", level: 'Medium', mins: 10, note: note10 },
  { id: 'fnd-l11', title: "Linux and the command line", level: 'Easy', mins: 9, note: note11 },
  { id: 'fnd-l12', title: "Reliable pipelines: orchestration, retries and idempotency", level: 'Medium', mins: 11, note: note12 },
];

export const questions = [...q01, ...q02, ...q03, ...q04, ...q05, ...q06, ...q07, ...q08, ...q09, ...q10, ...q11, ...q12];
export const flashcards = [...f01, ...f02, ...f03, ...f04, ...f05, ...f06, ...f07, ...f08, ...f09, ...f10, ...f11, ...f12];
