export const note = `
# Data quality

**In simple words:** Taste the food before you serve it. Checking data after the CEO sees a wrong number is too late.

**Technically:** rules that test data at each stage, with an action when a rule fails.

## The ChaiKart example

Tonight's feed from the delivery app has order 104 twice, an order with no customer and an amount of -999. Checks send those to quarantine and load the rest.

## 1. Six dimensions

| Dimension | Question |
|---|---|
| Completeness | Is anything missing? |
| Uniqueness | Is anything repeated? |
| Validity | Is it in the allowed format and range? |
| Accuracy | Does it match reality? |
| Consistency | Do systems agree? |
| Timeliness | Is it fresh enough? |

## 2. Checks in SQL

~~~sql
-- completeness
SELECT COUNT(*) FROM stg.orders WHERE cust_id IS NULL;

-- uniqueness
SELECT order_id, COUNT(*) FROM stg.orders GROUP BY order_id HAVING COUNT(*) > 1;

-- validity
SELECT * FROM stg.orders WHERE amount <= 0 OR status NOT IN ('open','shipped','cancelled');

-- referential integrity
SELECT o.order_id FROM stg.orders o
WHERE NOT EXISTS (SELECT 1 FROM dbo.customers c WHERE c.cust_id = o.cust_id);

-- timeliness
SELECT DATEDIFF(HOUR, MAX(modified_at), SYSUTCDATETIME()) AS hours_old FROM stg.orders;
~~~

## 3. Reconciliation

**In simple words:** Count the money at both ends of the trip.

| Compare | Source | Target |
|---|---|---|
| Row count | 10,000 | 10,000 |
| Sum of amount | 52,40,000 | 52,40,000 |

Matching counts with different sums still means a problem.

## 4. What to do when a check fails

| Action | When |
|---|---|
| **Fail** the run | critical: duplicate keys, totals do not match |
| **Quarantine** the row | a few bad rows; load the rest |
| **Warn** | minor: an optional field is empty |

~~~sql
INSERT INTO dq.quarantine (order_id, reason, batch_id)
SELECT order_id, 'amount not positive', @batch_id
FROM stg.orders WHERE amount <= 0;
~~~

Never silently drop rows.

## 5. Where to check

1. At the **source** with constraints.
2. At **staging** before transforming.
3. Before **publishing** to the warehouse.
4. After publishing: reconcile and watch freshness.

## 6. Tools

| Tool | Style |
|---|---|
| dbt tests | unique, not_null, accepted_values, relationships |
| Great Expectations | expectations with reports |
| Delta constraints | NOT NULL and CHECK |
| Lakeflow (DLT) expectations | keep, drop or fail per rule |

## 7. Data contracts

A written agreement with the producer: columns, types, rules and freshness. A breaking change is agreed before it ships.

## 8. Going deeper: Quality is agreed, not absolute

Each rule needs an owner, a threshold and an action. "No NULL customer id" may block publishing, while "phone missing in more than 5 percent of rows" may only warn.

Record the results of every run. A rate that slowly rises is a signal long before any single run fails, and the history shows when a source changed.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:quality-explorer}}

## Common mistakes

- Checking only row counts.
- Dropping bad rows with no record.
- Alerts nobody owns.
- Failing the whole load for a trivial field.
- Checking only at the end.

## Interview tip

"How do you ensure data quality?" Name the dimensions, where you check, what happens on failure, and who is alerted.

## Recap in simple words

1. Check **early** and at each stage.
2. Six **dimensions**.
3. **Reconcile** counts and sums.
4. **Fail, quarantine or warn**.
5. Give every alert an **owner**.

## Why: where this is used in production

| Where | How |
|---|---|
| **Finance reports** | Totals must match the source before publishing. |
| **Pipelines** | A gate stops bad batches. |
| **Machine learning** | Bad input gives bad predictions. |
| **Regulation** | Audits need proof that data was checked. |

**Real scenario:** ChaiKart's supplier feed started sending prices in paise instead of rupees. A range check quarantined the batch before revenue jumped 100 times on the dashboard.
`;

export const questions = [
  { id: 'sql-q91', topic: 'sql-l19', q: 'Duplicate order ids in ChaiKart\'s feed break which quality dimension?', options: ['Timeliness', 'Accuracy of clocks', 'Availability', 'Uniqueness'], answer: 3, exp: 'Each key should appear once.' },
  { id: 'sql-q92', topic: 'sql-l19', q: 'ChaiKart\'s delivery data arrives two days late. Which dimension fails?', options: ['Validity', 'Uniqueness', 'Timeliness', 'Consistency of types'], answer: 2, exp: 'Freshness is part of timeliness.' },
  { id: 'sql-q93', topic: 'sql-l19', q: 'A few ChaiKart rows have negative amounts. What is a good action?', options: ['Quarantine them with a reason and load the rest', 'Delete them silently', 'Ignore forever', 'Change them to random values'], answer: 0, exp: 'Quarantine keeps evidence and lets good data flow.' },
  { id: 'sql-q94', topic: 'sql-l19', q: 'ChaiKart\'s source and warehouse row counts match but the sales sums differ. What does this mean?', options: ['All is fine', 'The clock is wrong', 'An index is missing', 'Values were changed or wrong rows loaded'], answer: 3, exp: 'Reconcile values as well as counts.' },
  { id: 'sql-q95', topic: 'sql-l19', q: 'ChaiKart and its delivery partner agree a data contract. What is it?', options: ['A software licence', 'An agreed definition of columns, rules and freshness', 'A backup file', 'A primary key'], answer: 1, exp: 'It stops producers changing data without warning.' },
];

export const flashcards = [
  { id: 'sql-f73', topic: 'sql-l19', front: 'Six quality dimensions?', back: 'Completeness, uniqueness, validity, accuracy, consistency, timeliness. (ChaiKart: the delivery app\'s feed.)' },
  { id: 'sql-f74', topic: 'sql-l19', front: 'Fail, quarantine or warn?', back: 'Fail for critical, quarantine bad rows, warn for minor issues. (ChaiKart: the delivery app\'s feed.)' },
  { id: 'sql-f75', topic: 'sql-l19', front: 'What is reconciliation?', back: 'Comparing counts and sums between source and target. (ChaiKart: the delivery app\'s feed.)' },
  { id: 'sql-f76', topic: 'sql-l19', front: 'The four dbt generic tests?', back: 'unique, not_null, accepted_values, relationships. (ChaiKart: the delivery app\'s feed.)' },
];
