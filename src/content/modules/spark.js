// Module 6. All lessons use the ChaiKart shop.
import { note as note_spk01, questions as q_spk01, flashcards as f_spk01 } from './spk_l01';
import { note as note_spk02, questions as q_spk02, flashcards as f_spk02 } from './spk_l02';
import { note as note_spk03, questions as q_spk03, flashcards as f_spk03 } from './spk_l03';
import { note as note_spk04, questions as q_spk04, flashcards as f_spk04 } from './spk_l04';

// Basics come before the four original PySpark topics, the rest after them.
export const topicsBefore = [
  { id: 'spk-l01', title: "Spark driver and executors", level: 'Easy', mins: 7, note: note_spk01 },
  { id: 'spk-l02', title: "Jobs, stages and tasks", level: 'Medium', mins: 7, note: note_spk02 },
  { id: 'spk-l03', title: "Lazy evaluation", level: 'Easy', mins: 7, note: note_spk03 },
  { id: 'spk-l04', title: "DataFrame operations", level: 'Easy', mins: 7, note: note_spk04 },
];

export const topicsAfter = [
];

export const questions = [...q_spk01, ...q_spk02, ...q_spk03, ...q_spk04];
export const flashcards = [...f_spk01, ...f_spk02, ...f_spk03, ...f_spk04];
