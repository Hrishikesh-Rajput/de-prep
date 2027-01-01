// Module 7. All lessons use the ChaiKart shop.
import { note as note_tbl01, questions as q_tbl01, flashcards as f_tbl01 } from './tbl_l01';
import { note as note_tbl02, questions as q_tbl02, flashcards as f_tbl02 } from './tbl_l02';

export const topics = [
  { id: 'tbl-l01', title: "Table formats and the Delta log", level: 'Medium', mins: 15, note: note_tbl01 },
  { id: 'tbl-l02', title: "Apache Iceberg", level: 'Medium', mins: 15, note: note_tbl02 },
];

export const questions = [...q_tbl01, ...q_tbl02];
export const flashcards = [...f_tbl01, ...f_tbl02];
