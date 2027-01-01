// Module 6. All lessons use the ChaiKart shop.
import { note as note_spk01, questions as q_spk01, flashcards as f_spk01 } from './spk_l01';
import { note as note_spk02, questions as q_spk02, flashcards as f_spk02 } from './spk_l02';
import { note as note_spk03, questions as q_spk03, flashcards as f_spk03 } from './spk_l03';
import { note as note_spk04, questions as q_spk04, flashcards as f_spk04 } from './spk_l04';
import { note as note_spk05, questions as q_spk05, flashcards as f_spk05 } from './spk_l05';
import { note as note_spk06, questions as q_spk06, flashcards as f_spk06 } from './spk_l06';
import { note as note_spk07, questions as q_spk07, flashcards as f_spk07 } from './spk_l07';
import { note as note_spk08, questions as q_spk08, flashcards as f_spk08 } from './spk_l08';
import { note as note_spk09, questions as q_spk09, flashcards as f_spk09 } from './spk_l09';
import { note as note_spk10, questions as q_spk10, flashcards as f_spk10 } from './spk_l10';
import { note as note_spk11, questions as q_spk11, flashcards as f_spk11 } from './spk_l11';

// Basics come before the four original PySpark topics, the rest after them.
export const topicsBefore = [
  { id: 'spk-l01', title: "Spark driver and executors", level: 'Easy', mins: 7, note: note_spk01 },
  { id: 'spk-l02', title: "Jobs, stages and tasks", level: 'Medium', mins: 7, note: note_spk02 },
  { id: 'spk-l03', title: "Lazy evaluation", level: 'Easy', mins: 7, note: note_spk03 },
  { id: 'spk-l04', title: "DataFrame operations", level: 'Easy', mins: 7, note: note_spk04 },
  { id: 'spk-l05', title: "Reading the Spark UI", level: 'Medium', mins: 7, note: note_spk05 },
];

export const topicsAfter = [
  { id: 'spk-l06', title: "Data skew", level: 'Hard', mins: 7, note: note_spk06 },
  { id: 'spk-l07', title: "Caching and persistence", level: 'Medium', mins: 7, note: note_spk07 },
  { id: 'spk-l08', title: "Memory errors", level: 'Hard', mins: 7, note: note_spk08 },
  { id: 'spk-l09', title: "User-defined functions in Spark", level: 'Medium', mins: 7, note: note_spk09 },
  { id: 'spk-l10', title: "Window functions in Spark", level: 'Medium', mins: 7, note: note_spk10 },
  { id: 'spk-l11', title: "Structured Streaming", level: 'Hard', mins: 7, note: note_spk11 },
];

export const questions = [...q_spk01, ...q_spk02, ...q_spk03, ...q_spk04, ...q_spk05, ...q_spk06, ...q_spk07, ...q_spk08, ...q_spk09, ...q_spk10, ...q_spk11];
export const flashcards = [...f_spk01, ...f_spk02, ...f_spk03, ...f_spk04, ...f_spk05, ...f_spk06, ...f_spk07, ...f_spk08, ...f_spk09, ...f_spk10, ...f_spk11];
