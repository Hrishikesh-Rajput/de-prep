export const note = `
# Linux and the command line

**In simple words:** Most data servers run Linux, and you often look at files by typing commands.

## The ChaiKart example

The nightly job failed. The log file is on a server. A few commands find the error without opening the whole file.

## 1. Move around

| Command | Does |
|---|---|
| pwd | show the current folder |
| ls -l | list files with details |
| cd logs | change folder |

## 2. Look inside files

| Command | Does |
|---|---|
| head -n 5 sales.csv | first 5 lines |
| tail -f job.log | follow new lines |
| wc -l sales.csv | count lines |
| grep ERROR job.log | show matching lines |

## 3. Pipes

The | sign feeds one command into the next.

~~~bash
cut -d, -f2 sales.csv | sort | uniq -c
~~~

This counts how often each value of the second column appears.

## 4. Permissions and scheduling

chmod +x load.sh makes a script runnable. cron runs commands on a schedule:

~~~text
0 1 * * *  /opt/chaikart/load.sh    # every day at 01:00
~~~

## 5. Going deeper: Exit codes and automation

Every command returns an exit code: 0 for success, anything else for failure. Schedulers rely on it, so a script that fails but returns 0 will be reported as successful. In a shell script, "set -euo pipefail" stops on errors, on unset variables and on a failure inside a pipe.

Redirect output and errors to a log file, and remember that a scheduled job runs with a smaller environment than your own terminal.

## Common mistakes

- Running rm -r without checking the folder.
- Putting passwords inside scripts.

## Interview tip

Be ready to find an error in a large log with grep and tail.
`;

export const questions = [
  { id: 'fnd-q51', topic: 'fnd-l11', q: "Which command shows only ChaiKart's log lines containing ERROR?", options: ["ls ERROR", "cd ERROR", "pwd job.log", "grep ERROR job.log"], answer: 3, exp: "Correct answer: grep ERROR job.log." },
  { id: 'fnd-q52', topic: 'fnd-l11', q: "Which command counts the lines of sales.csv?", options: ["head sales.csv", "chmod sales.csv", "wc -l sales.csv", "cd sales.csv"], answer: 2, exp: "Correct answer: wc -l sales.csv." },
  { id: 'fnd-q53', topic: 'fnd-l11', q: "What does the | sign do?", options: ["Deletes a file", "Passes one command's output to the next", "Comments out a line", "Runs as administrator"], answer: 1, exp: "Correct answer: Passes one command's output to the next." },
  { id: 'fnd-q54', topic: 'fnd-l11', q: "The cron line 0 1 * * * runs when?", options: ["Every day at 01:00", "Every minute", "Once a year", "Every day at 10:00"], answer: 0, exp: "Correct answer: Every day at 01:00." },
  { id: 'fnd-q55', topic: 'fnd-l11', q: "What does chmod +x load.sh do?", options: ["Deletes the script", "Renames it", "Compresses it", "Makes the script executable"], answer: 3, exp: "Correct answer: Makes the script executable." },
];

export const flashcards = [
  { id: 'fnd-f41', topic: 'fnd-l11', front: "Find a word in a file?", back: "grep WORD file" },
  { id: 'fnd-f42', topic: 'fnd-l11', front: "Watch a log live?", back: "tail -f file" },
  { id: 'fnd-f43', topic: 'fnd-l11', front: "What is a pipe?", back: "It feeds one command's output into another." },
  { id: 'fnd-f44', topic: 'fnd-l11', front: "What runs scheduled commands?", back: "cron. ChaiKart loads at 01:00." },
];
