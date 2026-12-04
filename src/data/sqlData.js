export const SEED_SQL = `
DROP TABLE IF EXISTS sales;
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS departments;
CREATE TABLE departments (dept_id INTEGER PRIMARY KEY, dept_name TEXT);
CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER, salary INTEGER, hire_date TEXT, manager_id INTEGER);
CREATE TABLE sales (sale_id INTEGER PRIMARY KEY, emp_id INTEGER, amount INTEGER, sale_date TEXT);
INSERT INTO departments VALUES (1,'Data'),(2,'Engineering'),(3,'Sales'),(4,'HR');
INSERT INTO employees VALUES
(1,'Asha',1,90000,'2019-03-12',NULL),
(2,'Rohan',1,85000,'2020-06-01',1),
(3,'Meera',1,72000,'2021-09-15',1),
(4,'Kabir',2,95000,'2018-01-20',NULL),
(5,'Isha',2,88000,'2019-11-05',4),
(6,'Vikram',2,76000,'2022-02-14',4),
(7,'Neha',3,60000,'2020-08-30',NULL),
(8,'Arjun',3,65000,'2021-04-18',7),
(9,'Priya',3,58000,'2023-01-09',7),
(10,'Sameer',4,52000,'2019-07-23',NULL),
(11,'Tara',1,88000,'2022-10-03',1),
(12,'Dev',NULL,70000,'2023-05-11',NULL);
INSERT INTO sales VALUES
(1,7,1200,'2024-01-05'),
(2,8,800,'2024-01-09'),
(3,7,1500,'2024-02-14'),
(4,9,500,'2024-02-20'),
(5,8,2200,'2024-03-02'),
(6,7,900,'2024-03-18'),
(7,9,700,'2024-03-25'),
(8,8,1300,'2024-04-07');
`;

export const TABLES = [
  { name: 'departments', cols: 'dept_id, dept_name' },
  { name: 'employees', cols: 'emp_id, name, dept_id, salary, hire_date, manager_id' },
  { name: 'sales', cols: 'sale_id, emp_id, amount, sale_date' },
];

export const CHALLENGES = [
  {
    id: 'c1', level: 'Easy', title: 'Data team',
    prompt: 'List the names of employees in the Data department.',
    hint: 'JOIN employees to departments on dept_id, then filter dept_name.',
    solution: "SELECT e.name FROM employees e JOIN departments d ON e.dept_id = d.dept_id WHERE d.dept_name = 'Data'",
  },
  {
    id: 'c2', level: 'Easy', title: 'No department',
    prompt: 'List the names of employees who have no department.',
    hint: 'Use IS NULL, not = NULL.',
    solution: 'SELECT name FROM employees WHERE dept_id IS NULL',
  },
  {
    id: 'c3', level: 'Easy', title: 'Recent hires',
    prompt: 'List names of employees hired after 2021-01-01, ordered by hire date (oldest first).',
    hint: 'ORDER BY hire_date. Dates are ISO strings, so they compare correctly.',
    ordered: true,
    solution: "SELECT name FROM employees WHERE hire_date > '2021-01-01' ORDER BY hire_date",
  },
  {
    id: 'c4', level: 'Medium', title: 'Average salary',
    prompt: 'Return dept_name and the average salary per department, rounded to a whole number.',
    hint: 'GROUP BY dept_name and wrap AVG(salary) in ROUND(..., 0).',
    solution: 'SELECT d.dept_name, ROUND(AVG(e.salary)) AS avg_salary FROM employees e JOIN departments d ON e.dept_id = d.dept_id GROUP BY d.dept_name',
  },
  {
    id: 'c5', level: 'Medium', title: 'Big departments',
    prompt: 'Return dept_name and employee count for departments with more than 2 employees.',
    hint: 'Filter groups with HAVING, not WHERE.',
    solution: 'SELECT d.dept_name, COUNT(*) AS cnt FROM employees e JOIN departments d ON e.dept_id = d.dept_id GROUP BY d.dept_name HAVING COUNT(*) > 2',
  },
  {
    id: 'c6', level: 'Medium', title: 'Sales totals',
    prompt: 'Return each salesperson name and their total sales amount.',
    hint: 'JOIN employees to sales, GROUP BY name, SUM(amount).',
    solution: 'SELECT e.name, SUM(s.amount) AS total FROM employees e JOIN sales s ON e.emp_id = s.emp_id GROUP BY e.name',
  },
  {
    id: 'c7', level: 'Hard', title: 'Second highest salary',
    prompt: 'Return the second highest salary as a single value.',
    hint: 'Use a subquery: the MAX of salaries below the overall MAX.',
    solution: 'SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)',
  },
  {
    id: 'c8', level: 'Hard', title: 'Top earner per department',
    prompt: 'Return name and salary of the highest-paid employee in each department (ignore employees with no department).',
    hint: 'ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC), then keep row number 1.',
    solution: 'SELECT name, salary FROM (SELECT name, salary, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn FROM employees WHERE dept_id IS NOT NULL) WHERE rn = 1',
  },
];