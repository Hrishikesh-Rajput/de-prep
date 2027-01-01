// Module 14. All lessons use the ChaiKart shop.
import { note as note_ops01, questions as q_ops01, flashcards as f_ops01 } from './ops_l01';
import { note as note_ops02, questions as q_ops02, flashcards as f_ops02 } from './ops_l02';
import { note as note_ops03, questions as q_ops03, flashcards as f_ops03 } from './ops_l03';
import { note as note_ops04, questions as q_ops04, flashcards as f_ops04 } from './ops_l04';
import { note as note_ops05, questions as q_ops05, flashcards as f_ops05 } from './ops_l05';
import { note as note_ops06, questions as q_ops06, flashcards as f_ops06 } from './ops_l06';
import { note as note_ops07, questions as q_ops07, flashcards as f_ops07 } from './ops_l07';
import { note as note_ops08, questions as q_ops08, flashcards as f_ops08 } from './ops_l08';
import { note as note_ops09, questions as q_ops09, flashcards as f_ops09 } from './ops_l09';

export const topics = [
  { id: 'ops-l01', title: "Git for data engineers", level: 'Easy', mins: 7, note: note_ops01 },
  { id: 'ops-l02', title: "Docker", level: 'Medium', mins: 7, note: note_ops02 },
  { id: 'ops-l03', title: "CI/CD", level: 'Medium', mins: 7, note: note_ops03 },
  { id: 'ops-l04', title: "Testing pipelines", level: 'Medium', mins: 7, note: note_ops04 },
  { id: 'ops-l05', title: "Data catalog", level: 'Easy', mins: 7, note: note_ops05 },
  { id: 'ops-l06', title: "Data lineage", level: 'Easy', mins: 7, note: note_ops06 },
  { id: 'ops-l07', title: "Privacy and protecting personal data", level: 'Medium', mins: 7, note: note_ops07 },
  { id: 'ops-l08', title: "Data contracts", level: 'Medium', mins: 7, note: note_ops08 },
  { id: 'ops-l09', title: "Pipeline monitoring", level: 'Medium', mins: 7, note: note_ops09 },
];

export const questions = [...q_ops01, ...q_ops02, ...q_ops03, ...q_ops04, ...q_ops05, ...q_ops06, ...q_ops07, ...q_ops08, ...q_ops09];
export const flashcards = [...f_ops01, ...f_ops02, ...f_ops03, ...f_ops04, ...f_ops05, ...f_ops06, ...f_ops07, ...f_ops08, ...f_ops09];
