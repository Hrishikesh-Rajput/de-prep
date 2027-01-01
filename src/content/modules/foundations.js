// Module 1: Foundations. Twelve lessons, all on the ChaiKart shop.
import { note as note01, questions as q01, flashcards as f01 } from './fnd_l01';
import { note as note02, questions as q02, flashcards as f02 } from './fnd_l02';

export const topics = [
  { id: 'fnd-l01', title: "What is data engineering?", level: 'Easy', mins: 7, note: note01 },
  { id: 'fnd-l02', title: "The data lifecycle", level: 'Easy', mins: 7, note: note02 },
];

export const questions = [...q01, ...q02,          ];
export const flashcards = [...f01, ...f02,          ];
