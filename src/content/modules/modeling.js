// Module 4: Data Modeling. Twelve lessons, all on the ChaiKart shop.
import { note as note01, questions as q01, flashcards as f01 } from './dm_l01';
import { note as note02, questions as q02, flashcards as f02 } from './dm_l02';
import { note as note03, questions as q03, flashcards as f03 } from './dm_l03';
import { note as note04, questions as q04, flashcards as f04 } from './dm_l04';
import { note as note05, questions as q05, flashcards as f05 } from './dm_l05';
import { note as note06, questions as q06, flashcards as f06 } from './dm_l06';
import { note as note07, questions as q07, flashcards as f07 } from './dm_l07';
import { note as note08, questions as q08, flashcards as f08 } from './dm_l08';
import { note as note09, questions as q09, flashcards as f09 } from './dm_l09';
import { note as note10, questions as q10, flashcards as f10 } from './dm_l10';
import { note as note11, questions as q11, flashcards as f11 } from './dm_l11';
import { note as note12, questions as q12, flashcards as f12 } from './dm_l12';

export const topics = [
  { id: 'dm-l01', title: "Conceptual, logical and physical models", level: 'Easy', mins: 11, note: note01 },
  { id: 'dm-l02', title: "From business rules to entities", level: 'Easy', mins: 11, note: note02 },
  { id: 'dm-l03', title: "Natural and surrogate keys", level: 'Medium', mins: 12, note: note03 },
  { id: 'dm-l04', title: "Grain: what one row means", level: 'Medium', mins: 12, note: note04 },
  { id: 'dm-l05', title: "Facts and fact table types", level: 'Medium', mins: 13, note: note05 },
  { id: 'dm-l06', title: "Dimensions in detail", level: 'Medium', mins: 13, note: note06 },
  { id: 'dm-l07', title: "Star, snowflake and galaxy", level: 'Medium', mins: 11, note: note07 },
  { id: 'dm-l08', title: "Slowly changing dimensions", level: 'Hard', mins: 14, note: note08 },
  { id: 'dm-l09', title: "Many-to-many and hierarchies", level: 'Hard', mins: 12, note: note09 },
  { id: 'dm-l10', title: "Kimball, Inmon and the bus matrix", level: 'Medium', mins: 11, note: note10 },
  { id: 'dm-l11', title: "Data Vault", level: 'Hard', mins: 12, note: note11 },
  { id: 'dm-l12', title: "Wide tables, nested data and choosing", level: 'Medium', mins: 12, note: note12 },
];

export const questions = [...q01, ...q02, ...q03, ...q04, ...q05, ...q06, ...q07, ...q08, ...q09, ...q10, ...q11, ...q12];
export const flashcards = [...f01, ...f02, ...f03, ...f04, ...f05, ...f06, ...f07, ...f08, ...f09, ...f10, ...f11, ...f12];
