// Module 7. All lessons use the ChaiKart shop.
import { note as note_tbl01, questions as q_tbl01, flashcards as f_tbl01 } from './tbl_l01';
import { note as note_tbl02, questions as q_tbl02, flashcards as f_tbl02 } from './tbl_l02';
import { note as note_tbl03, questions as q_tbl03, flashcards as f_tbl03 } from './tbl_l03';
import { note as note_tbl04, questions as q_tbl04, flashcards as f_tbl04 } from './tbl_l04';
import { note as note_tbl05, questions as q_tbl05, flashcards as f_tbl05 } from './tbl_l05';
import { note as note_tbl06, questions as q_tbl06, flashcards as f_tbl06 } from './tbl_l06';
import { note as note_tbl07, questions as q_tbl07, flashcards as f_tbl07 } from './tbl_l07';
import { note as note_tbl08, questions as q_tbl08, flashcards as f_tbl08 } from './tbl_l08';
import { note as note_tbl09, questions as q_tbl09, flashcards as f_tbl09 } from './tbl_l09';
import { note as note_tbl10, questions as q_tbl10, flashcards as f_tbl10 } from './tbl_l10';
import { note as note_tbl11, questions as q_tbl11, flashcards as f_tbl11 } from './tbl_l11';
import { note as note_tbl12, questions as q_tbl12, flashcards as f_tbl12 } from './tbl_l12';
import { note as note_tbl13, questions as q_tbl13, flashcards as f_tbl13 } from './tbl_l13';
import { note as note_tbl14, questions as q_tbl14, flashcards as f_tbl14 } from './tbl_l14';
import { note as note_tbl15, questions as q_tbl15, flashcards as f_tbl15 } from './tbl_l15';
import { note as note_tbl16, questions as q_tbl16, flashcards as f_tbl16 } from './tbl_l16';
import { note as note_tbl17, questions as q_tbl17, flashcards as f_tbl17 } from './tbl_l17';

export const topics = [
  { id: 'tbl-l07', title: "Databricks workspace and architecture", level: 'Easy', mins: 9, note: note_tbl07 },
  { id: 'tbl-l08', title: "Clusters and compute types", level: 'Medium', mins: 9, note: note_tbl08 },
  { id: 'tbl-l09', title: "Notebooks and Git folders", level: 'Easy', mins: 9, note: note_tbl09 },
  { id: 'tbl-l01', title: "Table formats and the Delta log", level: 'Medium', mins: 15, note: note_tbl01 },
  { id: 'tbl-l02', title: "Apache Iceberg", level: 'Medium', mins: 15, note: note_tbl02 },
  { id: 'tbl-l03', title: "Time travel", level: 'Easy', mins: 13, note: note_tbl03 },
  { id: 'tbl-l04', title: "Compaction", level: 'Medium', mins: 13, note: note_tbl04 },
  { id: 'tbl-l05', title: "Clustering", level: 'Hard', mins: 13, note: note_tbl05 },
  { id: 'tbl-l06', title: "Vacuum and retention", level: 'Medium', mins: 13, note: note_tbl06 },
  { id: 'tbl-l10', title: "Unity Catalog", level: 'Medium', mins: 8, note: note_tbl10 },
  { id: 'tbl-l11', title: "Auto Loader", level: 'Medium', mins: 9, note: note_tbl11 },
  { id: 'tbl-l12', title: "Medallion architecture", level: 'Easy', mins: 7, note: note_tbl12 },
  { id: 'tbl-l13', title: "MERGE and change data feed", level: 'Hard', mins: 7, note: note_tbl13 },
  { id: 'tbl-l14', title: "Declarative pipelines", level: 'Medium', mins: 7, note: note_tbl14 },
  { id: 'tbl-l15', title: "Databricks jobs and workflows", level: 'Medium', mins: 7, note: note_tbl15 },
  { id: 'tbl-l16', title: "SQL warehouses and Photon", level: 'Easy', mins: 7, note: note_tbl16 },
  { id: 'tbl-l17', title: "Databricks performance tuning", level: 'Hard', mins: 7, note: note_tbl17 },
];

export const questions = [...q_tbl07, ...q_tbl08, ...q_tbl09, ...q_tbl10, ...q_tbl11, ...q_tbl12, ...q_tbl13, ...q_tbl14, ...q_tbl15, ...q_tbl16, ...q_tbl17, ...q_tbl01, ...q_tbl02, ...q_tbl03, ...q_tbl04, ...q_tbl05, ...q_tbl06];
export const flashcards = [...f_tbl07, ...f_tbl08, ...f_tbl09, ...f_tbl10, ...f_tbl11, ...f_tbl12, ...f_tbl13, ...f_tbl14, ...f_tbl15, ...f_tbl16, ...f_tbl17, ...f_tbl01, ...f_tbl02, ...f_tbl03, ...f_tbl04, ...f_tbl05, ...f_tbl06];
