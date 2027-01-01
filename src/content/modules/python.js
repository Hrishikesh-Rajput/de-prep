// Module 5. All lessons use the ChaiKart shop.
import { note as note_py01, questions as q_py01, flashcards as f_py01 } from './py_l01';
import { note as note_py02, questions as q_py02, flashcards as f_py02 } from './py_l02';

export const topics = [
  { id: 'py-l01', title: "Python data structures", level: 'Easy', mins: 9, note: note_py01 },
  { id: 'py-l02', title: "Working with files: CSV, JSON and Parquet", level: 'Easy', mins: 9, note: note_py02 },
];

export const questions = [...q_py01, ...q_py02];
export const flashcards = [...f_py01, ...f_py02];
