// Module 3: DBMS. Twelve lessons, all on the ChaiKart shop.
import { note as note01, questions as q01, flashcards as f01 } from './dbms_l01';
import { note as note02, questions as q02, flashcards as f02 } from './dbms_l02';

export const topics = [
  { id: 'dbms-l01', title: "DBMS and why files are not enough", level: 'Easy', mins: 13, note: note01 },
  { id: 'dbms-l02', title: "Three-schema architecture and data independence", level: 'Medium', mins: 14, note: note02 },
];

export const questions = [...q01, ...q02,          ];
export const flashcards = [...f01, ...f02,          ];
