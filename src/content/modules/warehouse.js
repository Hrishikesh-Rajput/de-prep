// Module 12. All lessons use the ChaiKart shop.
import { note as note_whs01, questions as q_whs01, flashcards as f_whs01 } from './whs_l01';
import { note as note_whs02, questions as q_whs02, flashcards as f_whs02 } from './whs_l02';
import { note as note_whs03, questions as q_whs03, flashcards as f_whs03 } from './whs_l03';
import { note as note_whs04, questions as q_whs04, flashcards as f_whs04 } from './whs_l04';
import { note as note_whs05, questions as q_whs05, flashcards as f_whs05 } from './whs_l05';
import { note as note_whs06, questions as q_whs06, flashcards as f_whs06 } from './whs_l06';
import { note as note_whs07, questions as q_whs07, flashcards as f_whs07 } from './whs_l07';
import { note as note_whs08, questions as q_whs08, flashcards as f_whs08 } from './whs_l08';
import { note as note_whs09, questions as q_whs09, flashcards as f_whs09 } from './whs_l09';
import { note as note_whs10, questions as q_whs10, flashcards as f_whs10 } from './whs_l10';
import { note as note_whs11, questions as q_whs11, flashcards as f_whs11 } from './whs_l11';
import { note as note_whs12, questions as q_whs12, flashcards as f_whs12 } from './whs_l12';
import { note as note_whs13, questions as q_whs13, flashcards as f_whs13 } from './whs_l13';
import { note as note_whs14, questions as q_whs14, flashcards as f_whs14 } from './whs_l14';
import { note as note_whs15, questions as q_whs15, flashcards as f_whs15 } from './whs_l15';
import { note as note_whs16, questions as q_whs16, flashcards as f_whs16 } from './whs_l16';
import { note as note_whs17, questions as q_whs17, flashcards as f_whs17 } from './whs_l17';
import { note as note_whs18, questions as q_whs18, flashcards as f_whs18 } from './whs_l18';
import { note as note_whs19, questions as q_whs19, flashcards as f_whs19 } from './whs_l19';
import { note as note_whs20, questions as q_whs20, flashcards as f_whs20 } from './whs_l20';
import { note as note_whs21, questions as q_whs21, flashcards as f_whs21 } from './whs_l21';
import { note as note_whs22, questions as q_whs22, flashcards as f_whs22 } from './whs_l22';
import { note as note_whs23, questions as q_whs23, flashcards as f_whs23 } from './whs_l23';
import { note as note_whs24, questions as q_whs24, flashcards as f_whs24 } from './whs_l24';

export const topics = [
  { id: 'whs-l01', title: "How a cloud warehouse works", level: 'Easy', mins: 6, note: note_whs01 },
  { id: 'whs-l02', title: "Columnar storage and data skipping", level: 'Medium', mins: 6, note: note_whs02 },
  { id: 'whs-l03', title: "Massively parallel processing", level: 'Medium', mins: 6, note: note_whs03 },
  { id: 'whs-l04', title: "Partitioning, clustering and sort keys", level: 'Medium', mins: 6, note: note_whs04 },
  { id: 'whs-l05', title: "The life of a query", level: 'Medium', mins: 6, note: note_whs05 },
  { id: 'whs-l06', title: "Bulk loading", level: 'Medium', mins: 6, note: note_whs06 },
  { id: 'whs-l07', title: "Continuous and streaming loads", level: 'Medium', mins: 6, note: note_whs07 },
  { id: 'whs-l08', title: "Semi-structured data in a warehouse", level: 'Medium', mins: 6, note: note_whs08 },
  { id: 'whs-l09', title: "External tables and the data lake", level: 'Medium', mins: 6, note: note_whs09 },
  { id: 'whs-l10', title: "Transforming inside the warehouse", level: 'Medium', mins: 6, note: note_whs10 },
  { id: 'whs-l11', title: "Updates, deletes and merge", level: 'Hard', mins: 6, note: note_whs11 },
  { id: 'whs-l12', title: "Materialized views and result caching", level: 'Medium', mins: 6, note: note_whs12 },
  { id: 'whs-l13', title: "Query tuning in a warehouse", level: 'Hard', mins: 6, note: note_whs13 },
  { id: 'whs-l14', title: "Joins at scale", level: 'Hard', mins: 6, note: note_whs14 },
  { id: 'whs-l15', title: "Concurrency and workload management", level: 'Medium', mins: 6, note: note_whs15 },
  { id: 'whs-l16', title: "Cost control", level: 'Medium', mins: 6, note: note_whs16 },
  { id: 'whs-l17', title: "Governance and data sharing", level: 'Medium', mins: 6, note: note_whs17 },
  { id: 'whs-l18', title: "Backup, time travel, cloning and recovery", level: 'Medium', mins: 6, note: note_whs18 },
  { id: 'whs-l19', title: "Data quality and reconciliation", level: 'Medium', mins: 6, note: note_whs19 },
  { id: 'whs-l20', title: "Monitoring queries and usage", level: 'Easy', mins: 6, note: note_whs20 },
  { id: 'whs-l21', title: "Serving BI tools and the semantic layer", level: 'Medium', mins: 6, note: note_whs21 },
  { id: 'whs-l22', title: "Comparing cloud warehouses", level: 'Medium', mins: 6, note: note_whs22 },
  { id: 'whs-l23', title: "Migrating a database to a warehouse", level: 'Hard', mins: 6, note: note_whs23 },
  { id: 'whs-l24', title: "Project: build the ChaiKart sales warehouse", level: 'Hard', mins: 6, note: note_whs24 },
];

export const questions = [...q_whs01, ...q_whs02, ...q_whs03, ...q_whs04, ...q_whs05, ...q_whs06, ...q_whs07, ...q_whs08, ...q_whs09, ...q_whs10, ...q_whs11, ...q_whs12, ...q_whs13, ...q_whs14, ...q_whs15, ...q_whs16, ...q_whs17, ...q_whs18, ...q_whs19, ...q_whs20, ...q_whs21, ...q_whs22, ...q_whs23, ...q_whs24];
export const flashcards = [...f_whs01, ...f_whs02, ...f_whs03, ...f_whs04, ...f_whs05, ...f_whs06, ...f_whs07, ...f_whs08, ...f_whs09, ...f_whs10, ...f_whs11, ...f_whs12, ...f_whs13, ...f_whs14, ...f_whs15, ...f_whs16, ...f_whs17, ...f_whs18, ...f_whs19, ...f_whs20, ...f_whs21, ...f_whs22, ...f_whs23, ...f_whs24];
