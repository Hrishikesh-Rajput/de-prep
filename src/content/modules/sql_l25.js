export const note = `
# Security

**In simple words:** ChaiKart's stockroom has a door, an ID check, a locker key and a camera. Database security has the same layers.

## The ChaiKart example

One customers table, four callers: the owner sees all, a Pune delivery rider sees only Pune rows, an analyst sees no names or phones, and a stranger gets nothing.

## 1. Authentication and authorization

| | Question | Example |
|---|---|---|
| Authentication | Who are you? | Microsoft Entra ID, SQL login |
| Authorization | What may you do? | roles and permissions |

## 2. Permissions and least privilege

**In simple words:** Give each person only the keys their job needs.

~~~sql
CREATE ROLE report_reader;
GRANT SELECT ON SCHEMA::rpt TO report_reader;
ALTER ROLE report_reader ADD MEMBER [asha];
DENY SELECT ON dbo.salaries TO report_reader;
~~~

GRANT allows, REVOKE removes a grant or deny, DENY blocks and normally wins.

{{diagram:sec-access}}

## 3. Row-level security

An inline table function decides which rows each user sees, applied by a security policy.

~~~sql
CREATE FUNCTION sec.fn_region (@region VARCHAR(20))
RETURNS TABLE WITH SCHEMABINDING AS
RETURN SELECT 1 AS ok WHERE @region = CAST(SESSION_CONTEXT(N'region') AS VARCHAR(20));
GO
CREATE SECURITY POLICY sec.sales_policy
ADD FILTER PREDICATE sec.fn_region(region) ON dbo.sales;
~~~

## 4. Masking and encryption

| Feature | Protects |
|---|---|
| Dynamic data masking | what some users see on screen |
| TDE | data, log and backup files at rest |
| Always Encrypted | sensitive columns, even from administrators |
| TLS | data on the network |

Masking is not a security boundary: a determined user with query rights can infer values.

{{diagram:sec-crypto}}

## 5. SQL injection and secrets

Always pass values as parameters (Lesson 8). Keep passwords out of code: use managed identity or a key vault.

## 6. Defence in depth

{{diagram:sec-layers}}

## 7. Going deeper: Auditing and review

Access that was right last year may be wrong today. Review who can read personal data, remove unused accounts and prefer groups to individual grants.

Log sign-ins, permission changes and large exports, and keep those logs where the people being audited cannot edit them. Test environments deserve the same care when they hold real data, or better, should not hold it.

## Common mistakes

- Giving applications db_owner.
- Sharing one login between people.
- Treating masking as encryption.
- Passwords in notebooks or Git.

## Interview tip

"How do you secure a database?" Answer by layers: network, identity, least privilege, row and column rules, encryption, auditing.

## Recap in simple words

1. **Who** you are, then **what** you may do.
2. **Least privilege** through roles.
3. **Row-level security** filters rows.
4. **Encrypt** in transit and at rest.
5. **Audit**.

## Why: where this is used in production

| Where | How |
|---|---|
| **Personal data** | Masking and row rules meet privacy law. |
| **Multi-tenant apps** | Each customer sees only their rows. |
| **Pipelines** | Managed identities replace stored passwords. |

**Real scenario:** A ChaiKart notebook with the database password was pushed to Git. The team rotated it, moved to managed identity and added secret scanning.
`;

export const questions = [
  { id: 'sql-q121', topic: 'sql-l25', q: 'ChaiKart asks a rider to sign in. Which question does authentication answer?', options: ['What may you do?', 'How fast is it?', 'Who are you?', 'Where is the backup?'], answer: 2, exp: 'Authorization is the second question: what may you do.' },
  { id: 'sql-q122', topic: 'sql-l25', q: 'A ChaiKart user is granted SELECT on customers by one role and denied by another. What is the result?', options: ['Access is denied', 'Access is allowed', 'Random', 'Read half the rows'], answer: 0, exp: 'DENY normally wins over GRANT.' },
  { id: 'sql-q123', topic: 'sql-l25', q: 'What does TDE protect for ChaiKart?', options: ['Data from users who can query', 'Only network traffic', 'Application code', 'Data and backup files at rest'], answer: 3, exp: 'Anyone with query permission still sees plain values.' },
  { id: 'sql-q124', topic: 'sql-l25', q: 'Which feature shows a Pune rider only Pune customers?', options: ['Data masking', 'Row-level security', 'TDE', 'A clustered index'], answer: 1, exp: 'A security predicate removes rows the user may not see.' },
  { id: 'sql-q125', topic: 'sql-l25', q: 'What is the best way for ChaiKart\'s pipeline to sign in without a stored password?', options: ['A password in the script', 'A shared admin login', 'No authentication', 'Managed identity'], answer: 3, exp: 'The platform issues and rotates the credential.' },
];

export const flashcards = [
  { id: 'sql-f97', topic: 'sql-l25', front: 'Authentication vs authorization?', back: 'Who you are vs what you may do. (ChaiKart: who can read customers.)' },
  { id: 'sql-f98', topic: 'sql-l25', front: 'What is least privilege?', back: 'Only the permissions the job needs. (ChaiKart: who can read customers.)' },
  { id: 'sql-f99', topic: 'sql-l25', front: 'TDE vs Always Encrypted?', back: 'TDE protects files. Always Encrypted hides values from the server too. (ChaiKart: who can read customers.)' },
  { id: 'sql-f100', topic: 'sql-l25', front: 'Is masking security?', back: 'It only hides output. It is not a boundary. (ChaiKart: who can read customers.)' },
];
