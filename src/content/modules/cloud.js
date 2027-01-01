// Module 11. All lessons use the ChaiKart shop.
import { note as note_cld01, questions as q_cld01, flashcards as f_cld01 } from './cld_l01';
import { note as note_cld02, questions as q_cld02, flashcards as f_cld02 } from './cld_l02';
import { note as note_cld03, questions as q_cld03, flashcards as f_cld03 } from './cld_l03';
import { note as note_cld04, questions as q_cld04, flashcards as f_cld04 } from './cld_l04';
import { note as note_cld05, questions as q_cld05, flashcards as f_cld05 } from './cld_l05';
import { note as note_cld06, questions as q_cld06, flashcards as f_cld06 } from './cld_l06';
import { note as note_cld07, questions as q_cld07, flashcards as f_cld07 } from './cld_l07';
import { note as note_cld08, questions as q_cld08, flashcards as f_cld08 } from './cld_l08';
import { note as note_cld09, questions as q_cld09, flashcards as f_cld09 } from './cld_l09';
import { note as note_cld10, questions as q_cld10, flashcards as f_cld10 } from './cld_l10';
import { note as note_cld11, questions as q_cld11, flashcards as f_cld11 } from './cld_l11';
import { note as note_cld12, questions as q_cld12, flashcards as f_cld12 } from './cld_l12';
import { note as note_cld13, questions as q_cld13, flashcards as f_cld13 } from './cld_l13';

export const topics = [
  { id: 'cld-l01', title: "Azure building blocks", level: 'Easy', mins: 8, note: note_cld01 },
  { id: 'cld-l02', title: "Cloud storage", level: 'Medium', mins: 8, note: note_cld02 },
  { id: 'cld-l03', title: "Cloud compute", level: 'Medium', mins: 8, note: note_cld03 },
  { id: 'cld-l04', title: "Identity and permissions", level: 'Medium', mins: 8, note: note_cld04 },
  { id: 'cld-l05', title: "Cloud cost", level: 'Easy', mins: 8, note: note_cld05 },
  { id: 'cld-l06', title: "Cloud networking basics", level: 'Medium', mins: 8, note: note_cld06 },
  { id: 'cld-l07', title: "Azure Data Factory", level: 'Medium', mins: 8, note: note_cld07 },
  { id: 'cld-l08', title: "Event-driven pipelines with functions", level: 'Medium', mins: 7, note: note_cld08 },
  { id: 'cld-l09', title: "Key Vault and secrets", level: 'Easy', mins: 7, note: note_cld09 },
  { id: 'cld-l10', title: "Infrastructure as code with Terraform", level: 'Medium', mins: 7, note: note_cld10 },
  { id: 'cld-l11', title: "Azure Monitor", level: 'Medium', mins: 7, note: note_cld11 },
  { id: 'cld-l12', title: "AWS and GCP equivalents", level: 'Easy', mins: 7, note: note_cld12 },
  { id: 'cld-l13', title: "Reliability and disaster recovery in the cloud", level: 'Hard', mins: 7, note: note_cld13 },
];

export const questions = [...q_cld06, ...q_cld07, ...q_cld08, ...q_cld09, ...q_cld10, ...q_cld11, ...q_cld12, ...q_cld13, ...q_cld01, ...q_cld02, ...q_cld03, ...q_cld04, ...q_cld05];
export const flashcards = [...f_cld06, ...f_cld07, ...f_cld08, ...f_cld09, ...f_cld10, ...f_cld11, ...f_cld12, ...f_cld13, ...f_cld01, ...f_cld02, ...f_cld03, ...f_cld04, ...f_cld05];
