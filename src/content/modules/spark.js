// Module 6. All lessons use the ChaiKart shop.
import { note as note_spk01, questions as q_spk01, flashcards as f_spk01 } from './spk_l01';

// Basics come before the four original PySpark topics, the rest after them.
export const topicsBefore = [
  { id: 'spk-l01', title: "Spark driver and executors", level: 'Easy', mins: 7, note: note_spk01 },
];

export const topicsAfter = [
];

export const questions = [...q_spk01];
export const flashcards = [...f_spk01];
