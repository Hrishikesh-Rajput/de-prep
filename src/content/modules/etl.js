// Module 8. All lessons use the ChaiKart shop.
import { note as note_dbt01, questions as q_dbt01, flashcards as f_dbt01 } from './dbt_l01';
import { note as note_dbt02, questions as q_dbt02, flashcards as f_dbt02 } from './dbt_l02';

export const topics = [
  { id: 'dbt-l01', title: "dbt models and ref", level: 'Easy', mins: 8, note: note_dbt01 },
  { id: 'dbt-l02', title: "dbt materializations and incremental models", level: 'Medium', mins: 8, note: note_dbt02 },
];

export const questions = [...q_dbt01, ...q_dbt02];
export const flashcards = [...f_dbt01, ...f_dbt02];
