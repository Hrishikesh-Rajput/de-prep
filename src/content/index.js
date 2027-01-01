import { topics as pyTopics } from '../data/pyspark';
import { questions as pyQuestions, flashcards as pyCards } from '../data/pysparkQuiz';
import * as sql from './modules/sql';
import * as foundations from './modules/foundations';
import * as dbms from './modules/dbms';
import * as modeling from './modules/modeling';
import * as warehouse from './modules/warehouse';
import * as python from './modules/python';
import * as spark from './modules/spark';
import * as databricks from './modules/databricks';
import * as etl from './modules/etl';
import * as orchestration from './modules/orchestration';
import * as streaming from './modules/streaming';
import * as cloud from './modules/cloud';
import * as nosql from './modules/nosql';
import * as devops from './modules/devops';
import * as design from './modules/design';

const PY_LEVEL = {
  'transformations-actions': 'Easy',
  'shuffle-partitioning': 'Medium',
  'joins-broadcast': 'Medium',
  'aqe-tuning': 'Hard',
};

// Register a module by id.
// Shape: { topics, questions, flashcards, plan?, complete? }
//   plan     = full lesson list (shows "coming soon" rows for lessons not written yet)
//   complete = false until every lesson exists (module quiz will not auto-complete the module)
const registry = {
  1: {
    topics: foundations.topics,
    questions: foundations.questions,
    flashcards: foundations.flashcards,
  },
  2: {
    topics: sql.topics,
    questions: sql.questions,
    flashcards: sql.flashcards,
    plan: sql.plan,
  },
  3: {
    topics: dbms.topics,
    questions: dbms.questions,
    flashcards: dbms.flashcards,
  },
  4: {
    topics: modeling.topics,
    questions: modeling.questions,
    flashcards: modeling.flashcards,
  },
  5: {
    topics: python.topics,
    questions: python.questions,
    flashcards: python.flashcards,
  },
  6: {
    topics: [
      ...spark.topicsBefore,
      ...pyTopics.map((t) => ({ ...t, level: PY_LEVEL[t.id] || 'Medium', mins: 5 })),
      ...spark.topicsAfter,
    ],
    questions: [...spark.questions, ...pyQuestions],
    flashcards: [...spark.flashcards, ...pyCards],
  },
  7: {
    topics: databricks.topics,
    questions: databricks.questions,
    flashcards: databricks.flashcards,
  },
  8: {
    topics: etl.topics,
    questions: etl.questions,
    flashcards: etl.flashcards,
  },
  9: {
    topics: orchestration.topics,
    questions: orchestration.questions,
    flashcards: orchestration.flashcards,
  },
  10: {
    topics: streaming.topics,
    questions: streaming.questions,
    flashcards: streaming.flashcards,
  },
  11: {
    topics: cloud.topics,
    questions: cloud.questions,
    flashcards: cloud.flashcards,
  },
  12: {
    topics: warehouse.topics,
    questions: warehouse.questions,
    flashcards: warehouse.flashcards,
  },
  13: {
    topics: nosql.topics,
    questions: nosql.questions,
    flashcards: nosql.flashcards,
  },
  14: {
    topics: devops.topics,
    questions: devops.questions,
    flashcards: devops.flashcards,
  },
  15: {
    topics: design.topics,
    questions: design.questions,
    flashcards: design.flashcards,
  },
};

const ids = Object.keys(registry).map(Number).sort((a, b) => a - b);

export const contentModuleIds = ids;
export const FIRST_MODULE = ids[0];
export const hasContent = (id) => !!registry[id];
export const isModuleComplete = (id) => registry[id]?.complete !== false;
export const moduleContent = (id) => registry[id] || { topics: [], questions: [], flashcards: [] };

export const allTopics = ids.flatMap((id) => registry[id].topics.map((t) => ({ ...t, moduleId: id })));
const topicLevel = Object.fromEntries(allTopics.map((t) => [t.id, t.level]));

export const allQuestions = ids.flatMap((id) =>
  registry[id].questions.map((q) => ({ ...q, moduleId: id, level: topicLevel[q.topic] || 'Medium' }))
);
export const allFlashcards = ids.flatMap((id) => registry[id].flashcards.map((f) => ({ ...f, moduleId: id })));

const topicMap = Object.fromEntries(allTopics.map((t) => [t.id, t]));
const questionMap = Object.fromEntries(allQuestions.map((q) => [q.id, q]));

export const getTopic = (id) => topicMap[id];
export const getQuestion = (id) => questionMap[id];
export const moduleOfTopic = (id) => topicMap[id]?.moduleId;

export const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};