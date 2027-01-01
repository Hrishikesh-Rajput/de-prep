export const note = `
# Growing in steps

**In simple words:** Add capability when a real problem asks for it.

## The ChaiKart example

From one shop database to many teams.

## 1. Stages

| Stage | Setup |
|---|---|
| 1 | reports on a database replica |
| 2 | warehouse with scheduled loads |
| 3 | modeled layers, tests, orchestration |
| 4 | streaming where needed, catalog, ownership |

## 2. Signals to move

Reports slow the app, numbers disagree, loads fail unnoticed, or teams queue for changes.

## 3. People

Ownership of data by domain, shared platform tools and agreed definitions.

## 4. Governance

Access, privacy and quality grow with the audience.

## 5. Cost

Review as you grow; unused pipelines accumulate.

## In more depth

**Buy or build.** Managed services cost money but save people, who are usually the scarcest thing in a small team.

**Self service.** As teams grow, the platform should let them add a table with tests and an owner without waiting for a central engineer.

**Standards** for naming, environments and deployment are cheap early and painful to add after hundreds of pipelines.

## Common mistakes

- Starting at stage 4.
- Tools without owners.

## Interview tip

Say what triggers each step.
`;

export const questions = [
  { id: 'sys-q46', topic: 'sys-l10', q: "First sensible step for reporting?", options: ["Build a streaming mesh", "Buy a large cluster", "Use a replica", "Write no reports"], answer: 2, exp: "It moves report load off the application with little work." },
  { id: 'sys-q47', topic: 'sys-l10', q: "Numbers disagreeing signals?", options: ["More disks", "Need for shared definitions and models", "Faster network", "Less testing"], answer: 1, exp: "Different people compute the same thing differently." },
  { id: 'sys-q48', topic: 'sys-l10', q: "Add streaming when?", options: ["A real freshness need exists", "It is fashionable", "Always first", "Never"], answer: 0, exp: "Streaming is worth its cost only for a real freshness need." },
  { id: 'sys-q49', topic: 'sys-l10', q: "As users grow you need more?", options: ["Governance", "Fonts", "Secrets in code", "Manual exports"], answer: 0, exp: "More readers raise questions of access, privacy and quality." },
  { id: 'sys-q50', topic: 'sys-l10', q: "Unused pipelines should be?", options: ["Kept for ever", "Copied", "Hidden", "Removed"], answer: 3, exp: "They cost money and confuse people." },
];

export const flashcards = [
  { id: 'sys-f37', topic: 'sys-l10', front: "Replica?", back: "Read copy." },
  { id: 'sys-f38', topic: 'sys-l10', front: "Trigger?", back: "A real problem." },
  { id: 'sys-f39', topic: 'sys-l10', front: "Domain ownership?", back: "Teams own their data." },
  { id: 'sys-f40', topic: 'sys-l10', front: "Platform?", back: "Shared tools." },
];
