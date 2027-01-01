// Module 15. All lessons use the ChaiKart shop.
import { note as note_sys01, questions as q_sys01, flashcards as f_sys01 } from './sys_l01';
import { note as note_sys02, questions as q_sys02, flashcards as f_sys02 } from './sys_l02';
import { note as note_sys03, questions as q_sys03, flashcards as f_sys03 } from './sys_l03';
import { note as note_sys04, questions as q_sys04, flashcards as f_sys04 } from './sys_l04';
import { note as note_sys05, questions as q_sys05, flashcards as f_sys05 } from './sys_l05';
import { note as note_sys06, questions as q_sys06, flashcards as f_sys06 } from './sys_l06';
import { note as note_sys07, questions as q_sys07, flashcards as f_sys07 } from './sys_l07';
import { note as note_sys08, questions as q_sys08, flashcards as f_sys08 } from './sys_l08';
import { note as note_sys09, questions as q_sys09, flashcards as f_sys09 } from './sys_l09';
import { note as note_sys10, questions as q_sys10, flashcards as f_sys10 } from './sys_l10';
import { note as note_sys11, questions as q_sys11, flashcards as f_sys11 } from './sys_l11';
import { note as note_sys12, questions as q_sys12, flashcards as f_sys12 } from './sys_l12';
import { note as note_sys13, questions as q_sys13, flashcards as f_sys13 } from './sys_l13';

export const topics = [
  { id: 'sys-l01', title: "Designing a data system", level: 'Medium', mins: 8, note: note_sys01 },
  { id: 'sys-l02', title: "Design practice: batch sales pipeline", level: 'Hard', mins: 8, note: note_sys02 },
  { id: 'sys-l03', title: "Design practice: live order dashboard", level: 'Hard', mins: 8, note: note_sys03 },
  { id: 'sys-l04', title: "Capstone: one end-to-end pipeline", level: 'Hard', mins: 8, note: note_sys04 },
  { id: 'sys-l05', title: "Capacity estimation", level: 'Medium', mins: 7, note: note_sys05 },
  { id: 'sys-l06', title: "Designing the ingestion layer", level: 'Medium', mins: 7, note: note_sys06 },
  { id: 'sys-l07', title: "Choosing storage", level: 'Medium', mins: 7, note: note_sys07 },
  { id: 'sys-l08', title: "Change-data-capture replication design", level: 'Hard', mins: 7, note: note_sys08 },
  { id: 'sys-l09', title: "Real-time analytics design", level: 'Hard', mins: 7, note: note_sys09 },
  { id: 'sys-l10', title: "A data platform for a growing company", level: 'Hard', mins: 7, note: note_sys10 },
  { id: 'sys-l11', title: "A recommendation feature pipeline", level: 'Hard', mins: 7, note: note_sys11 },
  { id: 'sys-l12', title: "Designing for failure", level: 'Hard', mins: 7, note: note_sys12 },
  { id: 'sys-l13', title: "Interview walk-through", level: 'Medium', mins: 7, note: note_sys13 },
];

export const questions = [...q_sys05, ...q_sys06, ...q_sys07, ...q_sys08, ...q_sys09, ...q_sys10, ...q_sys11, ...q_sys12, ...q_sys13, ...q_sys01, ...q_sys02, ...q_sys03, ...q_sys04];
export const flashcards = [...f_sys05, ...f_sys06, ...f_sys07, ...f_sys08, ...f_sys09, ...f_sys10, ...f_sys11, ...f_sys12, ...f_sys13, ...f_sys01, ...f_sys02, ...f_sys03, ...f_sys04];
