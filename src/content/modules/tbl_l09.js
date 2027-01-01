export const note = `
# Working in notebooks

**In simple words:** A notebook mixes code, results and notes. Keep it in Git so changes can be reviewed.

## The ChaiKart example

A notebook that cleans orders is edited by two people.

## 1. Cells and languages

Cells can be Python, SQL, Scala or R, switched with magic commands such as %sql. A temporary view created in one language can be read from another.

## 2. Widgets and parameters

~~~python
dbutils.widgets.text("run_date", "")
run_date = dbutils.widgets.get("run_date")
~~~

A job passes the date in, so the same notebook serves any day.

## 3. Git folders

Databricks Git folders, formerly called Repos, connect a workspace folder to a Git repository with branches and pull requests.

## 4. Keep logic testable

Put functions in ordinary Python files and call them from the notebook. Unit tests can then import them.

## 5. Order matters

Cells can be run in any order, so a notebook may work for you and fail as a job. Run it from top to bottom in a clean session before trusting it.

## In more depth

**Design tasks well.** Each task should do one thing and be safe to run again. Then a repair is cheap and the graph shows where time goes.

**Run identity.** Jobs should run as a service principal with only the access they need, not as the person who wrote them.

**Alerts worth having.** Failure, running much longer than usual, and not starting at all. Send them to a shared place with an owner.

**Cost.** Several tasks can share one job cluster to avoid repeated start up time.

## Common mistakes

- Secrets written into cells; use secret scopes.
- One very long notebook.

## Interview tip

Explain how a notebook becomes a reliable job.
`;

export const questions = [
  { id: 'tbl-q41', topic: 'tbl-l09', q: "Why use widgets in a job notebook?", options: ["To draw logos", "To store tables", "To pass parameters such as the run date", "To add users"], answer: 2, exp: "A widget lets the job pass the date in, so the same code runs for any day." },
  { id: 'tbl-q42', topic: 'tbl-l09', q: "Git folders give?", options: ["More memory", "Version control inside the workspace", "A database", "Backups of tables"], answer: 1, exp: "Git folders connect workspace code to a repository with branches and pull requests." },
  { id: 'tbl-q43', topic: 'tbl-l09', q: "Running cells out of order risks?", options: ["A notebook that fails as a job", "Faster results", "Data encryption", "Fewer costs"], answer: 0, exp: "A variable may exist only because you ran cells by hand; a job runs from the top." },
  { id: 'tbl-q44', topic: 'tbl-l09', q: "Reusable logic is best in?", options: ["Copy pasted cells", "Comments", "Screenshots", "Python modules"], answer: 3, exp: "Modules can be imported and unit tested; copied cells drift apart." },
  { id: 'tbl-q45', topic: 'tbl-l09', q: "Where should a password go?", options: ["A cell", "A widget default", "The notebook title", "A secret scope"], answer: 3, exp: "A secret scope keeps the value out of code, output and Git history." },
];

export const flashcards = [
  { id: 'tbl-f33', topic: 'tbl-l09', front: "%sql?", back: "Run a cell as SQL." },
  { id: 'tbl-f34', topic: 'tbl-l09', front: "Widget?", back: "Notebook parameter." },
  { id: 'tbl-f35', topic: 'tbl-l09', front: "Git folder?", back: "Repo in the workspace." },
  { id: 'tbl-f36', topic: 'tbl-l09', front: "Check?", back: "Run all from clean." },
];
