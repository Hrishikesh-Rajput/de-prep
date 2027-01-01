export const note = `
# One program, many settings

**In simple words:** Keep code the same everywhere and pass in what changes: dates, paths, passwords.

## The ChaiKart example

The load runs on test and production, and sometimes for a past date.

## 1. What goes where

| Setting | Where |
|---|---|
| run date | command-line argument |
| paths, database name | config file or environment variable |
| passwords, tokens | secret store or environment variable |
| business rules | code, with tests |

## 2. Arguments

~~~python
import argparse

p = argparse.ArgumentParser()
p.add_argument("--date", required=True)
p.add_argument("--dry-run", action="store_true")
args = p.parse_args()
~~~

Then run: python load.py --date 2027-03-01

## 3. Environment variables

~~~python
import os
password = os.environ["DB_PASSWORD"]      # fails loudly if missing
level = os.environ.get("LOG_LEVEL", "INFO")
~~~

## 4. Fail early

Read and check all settings at the start, not after an hour of work.

## 5. Secrets

Never commit them, print them or put them in an image. A .env file for local work belongs in .gitignore. A leaked secret must be replaced.

## 6. Dry run

A switch that shows what would happen without writing is very helpful for backfills.

## 7. Going deeper: Precedence

When a setting can come from several places, define one order, for example command line over environment variable over file over default, and print the final values at start with secrets hidden.

Typos in configuration are as dangerous as bugs. Reject unknown keys and check that paths and connections exist before processing begins.

## Common mistakes

- Dates taken from the clock inside the job.
- A default that points at production.

## Interview tip

Say how the same build moves from test to production.
`;

export const questions = [
  { id: 'py-q81', topic: 'py-l17', q: "Where should a database password live?", options: ["Secret store or environment variable", "In the Git repository", "In the log", "In the file name"], answer: 0, exp: "Correct answer: Secret store or environment variable." },
  { id: 'py-q82', topic: 'py-l17', q: "Why pass the run date as an argument?", options: ["It hides errors", "It is faster to compute", "It avoids tests", "Past dates can be reprocessed"], answer: 3, exp: "Correct answer: Past dates can be reprocessed." },
  { id: 'py-q83', topic: 'py-l17', q: "os.environ['X'] when X is missing?", options: ["Returns 0", "Returns empty text", "Raises an error", "Creates it"], answer: 2, exp: "Correct answer: Raises an error." },
  { id: 'py-q84', topic: 'py-l17', q: "A dry run does what?", options: ["Deletes data", "Shows actions without writing", "Runs twice", "Skips logging always"], answer: 1, exp: "Correct answer: Shows actions without writing." },
  { id: 'py-q85', topic: 'py-l17', q: "A secret was committed. Then?", options: ["Only delete the file", "Replace the secret", "Rename the branch", "Nothing"], answer: 1, exp: "Correct answer: Replace the secret." },
];

export const flashcards = [
  { id: 'py-f65', topic: 'py-l17', front: "argparse?", back: "Command-line arguments." },
  { id: 'py-f66', topic: 'py-l17', front: "Environment variable?", back: "Setting from outside the code." },
  { id: 'py-f67', topic: 'py-l17', front: "Fail early?", back: "Validate at start." },
  { id: 'py-f68', topic: 'py-l17', front: "Dry run?", back: "No writes." },
];
