export const note = `
# Cloud RDBMS and portability

**In simple words:** Cook at home, rent a kitchen, or order in. The more someone else does, the less you control.

## The ChaiKart example

ChaiKart moves to Azure. Its tables and procedures can go anywhere, but its nightly Agent job and cross-database report need another design on Azure SQL Database.

## 1. Service models

| Model | Example | You manage |
|---|---|---|
| IaaS | SQL Server on a VM | OS, patching, backups, database |
| PaaS | Azure SQL Database, Managed Instance, Amazon RDS, Cloud SQL | data, queries, access |
| Serverless | Azure SQL serverless | data and queries; compute scales automatically |

{{diagram:cloud-models}}

## 2. Choosing

{{diagram:cloud-choose}}

Azure SQL offers vCore and DTU purchase models. Elastic pools share resources across many databases.

## 3. Portability

| Task | SQL Server | PostgreSQL | MySQL |
|---|---|---|---|
| First rows | TOP (10) | LIMIT 10 | LIMIT 10 |
| Auto number | IDENTITY | IDENTITY or sequence | AUTO_INCREMENT |
| Current time | SYSUTCDATETIME() | now() | UTC_TIMESTAMP() |
| Join text | CONCAT or + | CONCAT or two pipes | CONCAT |

COALESCE and CASE work everywhere.

## 4. Migration

{{diagram:cloud-migrate}}

## 5. Cost and reliability

Check data egress charges, backup retention, the stated SLA and what happens in a region outage. Retry transient errors.

## 6. Going deeper: Portability is a spectrum

Standard SQL for joins and aggregation moves easily. Procedures, data types, date functions and locking behaviour often do not. Moving a database means testing behaviour, not only converting syntax.

Managed services remove patching and much backup work, but you still own the schema, the queries, access control and the bill.

## Common mistakes

- Assuming PaaS needs no backup planning.
- No retry for brief disconnects.
- Lift and shift with oversized servers.
- Using vendor features without knowing the exit cost.

## Interview tip

Compare by control, effort, compatibility and cost.

## Recap in simple words

1. **IaaS** is your server, **PaaS** is a service.
2. Your **data and access** stay your job.
3. Dialects differ, so test.
4. **Assess** before migrating.
5. Watch **cost**.

## Why: where this is used in production

| Where | How |
|---|---|
| **New applications** | PaaS to skip server administration. |
| **Legacy moves** | Managed Instance for compatibility. |
| **Irregular workloads** | Serverless to save money. |

**Real scenario:** ChaiKart moved to a managed database and expected no incidents, but a short failover broke checkout. Adding retries fixed it.
`;

export const questions = [
  { id: 'sql-q151', topic: 'sql-l31', q: 'In which model does ChaiKart still patch the operating system?', options: ['IaaS (SQL on a VM)', 'Azure SQL Database', 'Serverless', 'A managed service'], answer: 0, exp: 'On a VM the OS is yours.' },
  { id: 'sql-q152', topic: 'sql-l31', q: 'In every cloud model, who owns ChaiKart\'s data and access decisions?', options: ['Only the provider', 'Nobody', 'The network', 'You'], answer: 3, exp: 'Shared responsibility keeps data with the customer.' },
  { id: 'sql-q153', topic: 'sql-l31', q: 'Which of ChaiKart\'s SQL features is portable across major databases?', options: ['TOP (10)', 'COALESCE', 'IDENTITY(1,1)', 'GETDATE()'], answer: 1, exp: 'COALESCE is standard SQL.' },
  { id: 'sql-q154', topic: 'sql-l31', q: 'What is the first step of ChaiKart\'s migration?', options: ['Delete the source', 'Switch users at once', 'Turn off logging', 'Assess compatibility and size'], answer: 3, exp: 'Find blockers before moving.' },
  { id: 'sql-q155', topic: 'sql-l31', q: 'When is serverless compute most useful for ChaiKart?', options: ['Load is constant and heavy', 'No data exists', 'Usage is irregular with idle periods', 'You need OS access'], answer: 2, exp: 'Compute can scale down or pause.' },
];

export const flashcards = [
  { id: 'sql-f121', topic: 'sql-l31', front: 'IaaS vs PaaS?', back: 'You manage the server vs the provider does. (ChaiKart: moving the shop to Azure.)' },
  { id: 'sql-f122', topic: 'sql-l31', front: 'Managed Instance?', back: 'A managed service close to full SQL Server. (ChaiKart: moving the shop to Azure.)' },
  { id: 'sql-f123', topic: 'sql-l31', front: 'What is data egress?', back: 'Data leaving the cloud or region, often charged. (ChaiKart: moving the shop to Azure.)' },
  { id: 'sql-f124', topic: 'sql-l31', front: 'TOP equivalent in PostgreSQL?', back: 'LIMIT. (ChaiKart: moving the shop to Azure.)' },
];
