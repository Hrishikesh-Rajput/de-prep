// Module 7. All lessons use the ChaiKart shop.
import { note as note_tbl01, questions as q_tbl01, flashcards as f_tbl01 } from './tbl_l01';
import { note as note_tbl02, questions as q_tbl02, flashcards as f_tbl02 } from './tbl_l02';
import { note as note_tbl03, questions as q_tbl03, flashcards as f_tbl03 } from './tbl_l03';
import { note as note_tbl04, questions as q_tbl04, flashcards as f_tbl04 } from './tbl_l04';

export const topics = [
  { id: 'tbl-l01', title: "Table formats and the Delta log", level: 'Medium', mins: 15, note: note_tbl01 },
  { id: 'tbl-l02', title: "Apache Iceberg", level: 'Medium', mins: 15, note: note_tbl02 },
  { id: 'tbl-l03', title: "Time travel", level: 'Easy', mins: 13, note: note_tbl03 },
  { id: 'tbl-l04', title: "Compaction", level: 'Medium', mins: 13, note: note_tbl04 },
];

export const questions = [...q_tbl01, ...q_tbl02, ...q_tbl03, ...q_tbl04];
export const flashcards = [...f_tbl01, ...f_tbl02, ...f_tbl03, ...f_tbl04];
