// Module 8. All lessons use the ChaiKart shop.
import { note as note_dbt01, questions as q_dbt01, flashcards as f_dbt01 } from './dbt_l01';
import { note as note_dbt02, questions as q_dbt02, flashcards as f_dbt02 } from './dbt_l02';
import { note as note_dbt03, questions as q_dbt03, flashcards as f_dbt03 } from './dbt_l03';
import { note as note_dbt04, questions as q_dbt04, flashcards as f_dbt04 } from './dbt_l04';
import { note as note_dbt05, questions as q_dbt05, flashcards as f_dbt05 } from './dbt_l05';
import { note as note_dbt06, questions as q_dbt06, flashcards as f_dbt06 } from './dbt_l06';
import { note as note_dbt07, questions as q_dbt07, flashcards as f_dbt07 } from './dbt_l07';
import { note as note_dbt08, questions as q_dbt08, flashcards as f_dbt08 } from './dbt_l08';
import { note as note_dbt09, questions as q_dbt09, flashcards as f_dbt09 } from './dbt_l09';
import { note as note_dbt10, questions as q_dbt10, flashcards as f_dbt10 } from './dbt_l10';
import { note as note_dbt11, questions as q_dbt11, flashcards as f_dbt11 } from './dbt_l11';
import { note as note_dbt12, questions as q_dbt12, flashcards as f_dbt12 } from './dbt_l12';
import { note as note_dbt13, questions as q_dbt13, flashcards as f_dbt13 } from './dbt_l13';
import { note as note_dbt14, questions as q_dbt14, flashcards as f_dbt14 } from './dbt_l14';
import { note as note_dbt15, questions as q_dbt15, flashcards as f_dbt15 } from './dbt_l15';

export const topics = [
  { id: 'dbt-l05', title: "Pipeline design patterns", level: 'Medium', mins: 8, note: note_dbt05 },
  { id: 'dbt-l06', title: "Change data capture in depth", level: 'Hard', mins: 9, note: note_dbt06 },
  { id: 'dbt-l07', title: "Loading slowly changing dimensions", level: 'Hard', mins: 8, note: note_dbt07 },
  { id: 'dbt-l08', title: "Cleaning and deduplication", level: 'Medium', mins: 8, note: note_dbt08 },
  { id: 'dbt-l09', title: "Ingestion tools", level: 'Easy', mins: 8, note: note_dbt09 },
  { id: 'dbt-l10', title: "Idempotent loads and backfills", level: 'Medium', mins: 7, note: note_dbt10 },
  { id: 'dbt-l11', title: "Schema drift", level: 'Medium', mins: 8, note: note_dbt11 },
  { id: 'dbt-l12', title: "Rejected rows and recovery", level: 'Medium', mins: 8, note: note_dbt12 },
  { id: 'dbt-l01', title: "dbt models and ref", level: 'Easy', mins: 8, note: note_dbt01 },
  { id: 'dbt-l02', title: "dbt materializations and incremental models", level: 'Medium', mins: 8, note: note_dbt02 },
  { id: 'dbt-l03', title: "dbt tests and documentation", level: 'Easy', mins: 8, note: note_dbt03 },
  { id: 'dbt-l04', title: "dbt sources, seeds and snapshots", level: 'Medium', mins: 8, note: note_dbt04 },
  { id: 'dbt-l13', title: "dbt macros and packages", level: 'Medium', mins: 7, note: note_dbt13 },
  { id: 'dbt-l14', title: "dbt project structure and CI", level: 'Medium', mins: 8, note: note_dbt14 },
  { id: 'dbt-l15', title: "Reverse ETL", level: 'Easy', mins: 7, note: note_dbt15 },
];

export const questions = [...q_dbt05, ...q_dbt06, ...q_dbt07, ...q_dbt08, ...q_dbt09, ...q_dbt10, ...q_dbt11, ...q_dbt12, ...q_dbt13, ...q_dbt14, ...q_dbt15, ...q_dbt01, ...q_dbt02, ...q_dbt03, ...q_dbt04];
export const flashcards = [...f_dbt05, ...f_dbt06, ...f_dbt07, ...f_dbt08, ...f_dbt09, ...f_dbt10, ...f_dbt11, ...f_dbt12, ...f_dbt13, ...f_dbt14, ...f_dbt15, ...f_dbt01, ...f_dbt02, ...f_dbt03, ...f_dbt04];
