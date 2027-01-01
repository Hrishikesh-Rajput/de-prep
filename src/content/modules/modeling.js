// Module 4: Data Modeling. Twelve lessons, all on the ChaiKart shop.
import { note as note01, questions as q01, flashcards as f01 } from './dm_l01';
import { note as note02, questions as q02, flashcards as f02 } from './dm_l02';

export const topics = [
  { id: 'dm-l01', title: "Conceptual, logical and physical models", level: 'Easy', mins: 11, note: note01 },
  { id: 'dm-l02', title: "From business rules to entities", level: 'Easy', mins: 11, note: note02 },
];

export const questions = [...q01, ...q02];
export const flashcards = [...f01, ...f02];
