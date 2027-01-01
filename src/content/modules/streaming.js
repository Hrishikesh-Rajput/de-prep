// Module 10. All lessons use the ChaiKart shop.
import { note as note_stm01, questions as q_stm01, flashcards as f_stm01 } from './stm_l01';
import { note as note_stm02, questions as q_stm02, flashcards as f_stm02 } from './stm_l02';

export const topics = [
  { id: 'stm-l01', title: "Kafka topics and partitions", level: 'Easy', mins: 8, note: note_stm01 },
  { id: 'stm-l02', title: "Offsets and delivery guarantees", level: 'Hard', mins: 8, note: note_stm02 },
];

export const questions = [...q_stm01, ...q_stm02];
export const flashcards = [...f_stm01, ...f_stm02];
