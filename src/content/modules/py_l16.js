export const note = `
# Talking to a database

**In simple words:** Connect, send a query with parameters, and commit all related changes together.

## The ChaiKart example

Save an order and reduce stock. Either both happen or neither.

## 1. The shape

~~~python
import sqlite3

conn = sqlite3.connect("shop.db")
rows = conn.execute("SELECT * FROM orders WHERE cust_id = ?", (1,)).fetchall()
~~~

Other databases use their own drivers, such as pyodbc for SQL Server, with the same idea. The placeholder style differs.

## 2. Never glue SQL together

~~~python
# dangerous
conn.execute("SELECT * FROM users WHERE name = '" + name + "'")
# safe
conn.execute("SELECT * FROM users WHERE name = ?", (name,))
~~~

Glued text lets input become part of the command. This is **SQL injection**.

## 3. Transactions

~~~python
with conn:
    conn.execute("INSERT INTO orders(order_id) VALUES (?)", (104,))
    conn.execute("UPDATE stock SET qty = qty - 1 WHERE item = ?", ("Pen",))
~~~

In sqlite3, with conn commits on success and rolls back on an error. It does not close the connection.

## 4. Volume

Use executemany or a bulk load instead of one statement per row. Fetch large results in batches with fetchmany.

## 5. Connections

Close them when done. Services reuse a **pool** because opening connections is costly. Keep passwords out of the code.

## 6. Going deeper: Autocommit and errors

Drivers differ on when a transaction starts, so read the driver's documentation rather than assuming. After an error, roll back before using the connection again.

Libraries such as SQLAlchemy give one interface across databases and manage pools. They do not remove the need to think about the SQL produced, especially loops that run one query per row.

## Common mistakes

- Committing after each row.
- SELECT * into memory from a huge table.

## Interview tip

Explain injection and parameters in two sentences.
`;

export const questions = [
  { id: 'py-q76', topic: 'py-l16', q: "What prevents SQL injection?", options: ["String joining", "Longer passwords only", "SELECT *", "Query parameters"], answer: 3, exp: "Correct answer: Query parameters." },
  { id: 'py-q77', topic: 'py-l16', q: "Two writes must succeed together. Use?", options: ["Two connections", "A CSV", "A print", "A transaction"], answer: 3, exp: "Correct answer: A transaction." },
  { id: 'py-q78', topic: 'py-l16', q: "For inserting many rows use?", options: ["One connect per row", "A comment", "executemany or bulk load", "A global list"], answer: 2, exp: "Correct answer: executemany or bulk load." },
  { id: 'py-q79', topic: 'py-l16', q: "with conn in sqlite3 does?", options: ["Closes the database server", "Commits or rolls back the transaction", "Drops tables", "Encrypts the file"], answer: 1, exp: "Correct answer: Commits or rolls back the transaction." },
  { id: 'py-q80', topic: 'py-l16', q: "A connection pool is for?", options: ["Reusing open connections", "Storing query results forever", "Sorting rows", "Logging"], answer: 0, exp: "Correct answer: Reusing open connections." },
];

export const flashcards = [
  { id: 'py-f61', topic: 'py-l16', front: "Parameter?", back: "Value sent apart from SQL text." },
  { id: 'py-f62', topic: 'py-l16', front: "Injection?", back: "Input executed as SQL." },
  { id: 'py-f63', topic: 'py-l16', front: "Commit?", back: "Make changes permanent." },
  { id: 'py-f64', topic: 'py-l16', front: "executemany?", back: "One statement, many rows." },
];
