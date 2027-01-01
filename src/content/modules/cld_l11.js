export const note = `
# Seeing what runs

**In simple words:** Collect metrics and logs from resources, query them and raise alerts.

## The ChaiKart example

The database is slow every morning.

## 1. Pieces

| Piece | Holds or does |
|---|---|
| metrics | numbers over time |
| Log Analytics | logs you can query |
| alerts | rules that notify |
| workbooks, dashboards | views |

## 2. Query logs

Logs are queried with KQL.

~~~text
AzureDiagnostics
| where TimeGenerated > ago(1h)
| summarize count() by ResourceProvider
~~~

## 3. Turn on

Many resource logs are collected only after you add a diagnostic setting.

## 4. Alerts

Route to an action group: email, message or webhook.

## 5. Cost

Log volume is billed. Keep what you use, for as long as you need.

## In more depth

**Alerts need thresholds that mean something.** CPU at 90 percent for one minute may be fine; a queue growing for thirty minutes is not.

**One workspace** for related resources lets one query follow a problem across them.

**Application logs** should include the run id, table and row counts, in a structured form that can be filtered.

**Check privacy.** Logs can capture query text containing personal data.

## Common mistakes

- No diagnostic settings until after the incident.
- Alerts sent to an unread mailbox.

## Interview tip

Name a metric, a log and an alert for one pipeline.
`;

export const questions = [
  { id: 'cld-q51', topic: 'cld-l11', q: "Log queries use?", options: ["HTML", "CSS", "KQL", "YAML only"], answer: 2, exp: "Kusto Query Language is what Log Analytics uses." },
  { id: 'cld-q52', topic: 'cld-l11', q: "Resource logs often need?", options: ["A new region", "A diagnostic setting", "A dashboard first", "Nothing ever"], answer: 1, exp: "Without it many resource logs are never collected." },
  { id: 'cld-q53', topic: 'cld-l11', q: "An action group?", options: ["Runs SQL", "Says who is notified", "Stores files", "Creates roles"], answer: 1, exp: "It holds the recipients and actions an alert triggers." },
  { id: 'cld-q54', topic: 'cld-l11', q: "Log cost grows with?", options: ["Volume and retention", "Alert names", "Column colours", "User count only"], answer: 0, exp: "You pay for what is ingested and how long it is kept." },
  { id: 'cld-q55', topic: 'cld-l11', q: "CPU over time is a?", options: ["Role", "Secret", "Schema", "Metric"], answer: 3, exp: "It is a number sampled over time." },
];

export const flashcards = [
  { id: 'cld-f41', topic: 'cld-l11', front: "Metric?", back: "Number over time." },
  { id: 'cld-f42', topic: 'cld-l11', front: "KQL?", back: "Log query language." },
  { id: 'cld-f43', topic: 'cld-l11', front: "Action group?", back: "Who to notify." },
  { id: 'cld-f44', topic: 'cld-l11', front: "Diagnostic setting?", back: "Sends resource logs." },
];
