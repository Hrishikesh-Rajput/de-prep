// Module 9. All lessons use the ChaiKart shop.
import { note as note_air01, questions as q_air01, flashcards as f_air01 } from './air_l01';
import { note as note_air02, questions as q_air02, flashcards as f_air02 } from './air_l02';
import { note as note_air03, questions as q_air03, flashcards as f_air03 } from './air_l03';
import { note as note_air04, questions as q_air04, flashcards as f_air04 } from './air_l04';
import { note as note_air05, questions as q_air05, flashcards as f_air05 } from './air_l05';
import { note as note_air06, questions as q_air06, flashcards as f_air06 } from './air_l06';
import { note as note_air07, questions as q_air07, flashcards as f_air07 } from './air_l07';
import { note as note_air08, questions as q_air08, flashcards as f_air08 } from './air_l08';
import { note as note_air09, questions as q_air09, flashcards as f_air09 } from './air_l09';
import { note as note_air10, questions as q_air10, flashcards as f_air10 } from './air_l10';
import { note as note_air11, questions as q_air11, flashcards as f_air11 } from './air_l11';
import { note as note_air12, questions as q_air12, flashcards as f_air12 } from './air_l12';

export const topics = [
  { id: 'air-l01', title: "Airflow DAGs and tasks", level: 'Easy', mins: 8, note: note_air01 },
  { id: 'air-l02', title: "Scheduling and backfills", level: 'Medium', mins: 8, note: note_air02 },
  { id: 'air-l03', title: "Operators, sensors and XCom", level: 'Medium', mins: 8, note: note_air03 },
  { id: 'air-l04', title: "Retries, alerts and failure handling", level: 'Medium', mins: 8, note: note_air04 },
  { id: 'air-l05', title: "Task dependencies and branching", level: 'Medium', mins: 8, note: note_air05 },
  { id: 'air-l06', title: "Dynamic task mapping", level: 'Medium', mins: 7, note: note_air06 },
  { id: 'air-l07', title: "Data-aware scheduling", level: 'Medium', mins: 8, note: note_air07 },
  { id: 'air-l08', title: "Executors and scaling Airflow", level: 'Hard', mins: 7, note: note_air08 },
  { id: 'air-l09', title: "Testing DAGs", level: 'Medium', mins: 7, note: note_air09 },
  { id: 'air-l10', title: "Running Airflow in production", level: 'Hard', mins: 7, note: note_air10 },
  { id: 'air-l11', title: "Airflow, Dagster, Prefect and Data Factory", level: 'Easy', mins: 7, note: note_air11 },
  { id: 'air-l12', title: "Pipeline SLAs and observability", level: 'Medium', mins: 7, note: note_air12 },
];

export const questions = [...q_air05, ...q_air06, ...q_air07, ...q_air08, ...q_air09, ...q_air10, ...q_air11, ...q_air12, ...q_air01, ...q_air02, ...q_air03, ...q_air04];
export const flashcards = [...f_air05, ...f_air06, ...f_air07, ...f_air08, ...f_air09, ...f_air10, ...f_air11, ...f_air12, ...f_air01, ...f_air02, ...f_air03, ...f_air04];
