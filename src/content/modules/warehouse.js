// Module 12. All lessons use the ChaiKart shop.
import { note as note_whs01, questions as q_whs01, flashcards as f_whs01 } from './whs_l01';
import { note as note_whs02, questions as q_whs02, flashcards as f_whs02 } from './whs_l02';
import { note as note_whs03, questions as q_whs03, flashcards as f_whs03 } from './whs_l03';

export const topics = [
  { id: 'whs-l01', title: "How a cloud warehouse works", level: 'Easy', mins: 6, note: note_whs01 },
  { id: 'whs-l02', title: "Columnar storage and data skipping", level: 'Medium', mins: 6, note: note_whs02 },
  { id: 'whs-l03', title: "Massively parallel processing", level: 'Medium', mins: 6, note: note_whs03 },
];

export const questions = [...q_whs01, ...q_whs02, ...q_whs03];
export const flashcards = [...f_whs01, ...f_whs02, ...f_whs03];
