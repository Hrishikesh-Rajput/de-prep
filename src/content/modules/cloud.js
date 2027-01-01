// Module 11. All lessons use the ChaiKart shop.
import { note as note_cld01, questions as q_cld01, flashcards as f_cld01 } from './cld_l01';
import { note as note_cld02, questions as q_cld02, flashcards as f_cld02 } from './cld_l02';

export const topics = [
  { id: 'cld-l01', title: "Azure building blocks", level: 'Easy', mins: 8, note: note_cld01 },
  { id: 'cld-l02', title: "Cloud storage", level: 'Medium', mins: 8, note: note_cld02 },
];

export const questions = [...q_cld01, ...q_cld02];
export const flashcards = [...f_cld01, ...f_cld02];
