// One scene per lesson, all on the same ChaiKart shop data.
import * as fnd from './foundations';
import * as db from './dbms';
import * as dm from './modeling';
import { player } from './player';
import { lessonScenes } from '../../data/lessonScenes';
import { Keys, Rules, Normal, Copies, Relations, Views, Temps, Proc } from './act1';
import { Funcs, Trigger, Cursor, Journey, Index, Plan, Locks, Star } from './act2';
import { Load, Parts, Quality, Json, Pages, Sniff, Restore, Replica } from './act3';
import { Secure, History, Medal, Shards, Ship, Watch, Cloud } from './act4';

const list = [Keys, Rules, Normal, Copies, Relations, Views, Temps, Proc, Funcs, Trigger, Cursor, Journey, Index, Plan, Locks, Star,
  Load, Parts, Quality, Json, Pages, Sniff, Restore, Replica, Secure, History, Medal, Shards, Ship, Watch, Cloud];

const basics = [fnd.Role, fnd.Life, fnd.Types, fnd.Formats, fnd.Workloads, fnd.Homes, fnd.Timing, fnd.Etl, fnd.Ingest, fnd.Cluster, fnd.Shell, fnd.Dag];
const theory = [db.Files, db.Levels, db.Models, db.Relation, db.Algebra, db.Languages, db.Closure, db.FourNf, db.Schedules, db.Protocols, db.Recovery, db.Organize];
const design = [dm.Stages, dm.Rules, dm.Keys, dm.Grain, dm.Facts, dm.Dimensions, dm.Shapes, dm.History, dm.Bridge, dm.Bus, dm.Vault, dm.Wide];
const keyed = (prefix, items) => items.map((Scene, i) => [prefix + String(i + 1).padStart(2, '0'), Scene]);

export const scenes = Object.fromEntries([...keyed('sql-l', list), ...keyed('fnd-l', basics), ...keyed('dbms-l', theory), ...keyed('dm-l', design),
  ...Object.entries(lessonScenes).map(([id, [story, views]], i) => [id, player(story, views, i)])]);
