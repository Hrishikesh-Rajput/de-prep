// Module 15. All lessons use the ChaiKart shop.
import { note as note_sys01, questions as q_sys01, flashcards as f_sys01 } from './sys_l01';
import { note as note_sys02, questions as q_sys02, flashcards as f_sys02 } from './sys_l02';

export const topics = [
  { id: 'sys-l01', title: "Designing a data system", level: 'Medium', mins: 8, note: note_sys01 },
  { id: 'sys-l02', title: "Design practice: batch sales pipeline", level: 'Hard', mins: 8, note: note_sys02 },
];

export const questions = [...q_sys01, ...q_sys02];
export const flashcards = [...f_sys01, ...f_sys02];
