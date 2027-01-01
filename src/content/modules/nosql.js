// Module 13. All lessons use the ChaiKart shop.
import { note as note_nsq01, questions as q_nsq01, flashcards as f_nsq01 } from './nsq_l01';
import { note as note_nsq02, questions as q_nsq02, flashcards as f_nsq02 } from './nsq_l02';

export const topics = [
  { id: 'nsq-l01', title: "CAP theorem and consistency", level: 'Medium', mins: 8, note: note_nsq01 },
  { id: 'nsq-l02', title: "Key-value stores", level: 'Easy', mins: 8, note: note_nsq02 },
];

export const questions = [...q_nsq01, ...q_nsq02];
export const flashcards = [...f_nsq01, ...f_nsq02];
