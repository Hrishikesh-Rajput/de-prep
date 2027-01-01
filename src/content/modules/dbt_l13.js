export const note = `
# Reusing SQL

**In simple words:** A macro is a function that writes SQL. A package is a shared set of them.

## The ChaiKart example

Converting paise to rupees is repeated in many models.

## 1. A macro

~~~text
{% macro rupees(col) %}
  ({{ col }} / 100.0)
{% endmacro %}

select {{ rupees('amount_paise') }} as amount from {{ ref('stg_orders') }}
~~~

## 2. Jinja

if and for blocks generate SQL, for example one column per payment method.

## 3. Packages

dbt_utils and others add tests and helpers. List them in packages.yml, pin versions and run dbt deps.

## 4. Read the output

Check the compiled SQL in the target folder when behaviour surprises you.

## 5. Restraint

A little repeated SQL is easier to read than clever templates.

## In more depth

**Macro or model.** A macro repeats an expression; a model stores a result. If several models need the same joined data, build a model. If they need the same formula, use a macro.

**Arguments.** Give defaults so the common call stays short.

**Testing.** A macro has no test of its own in the ordinary sense; test the models that use it with known input, and read the compiled SQL once.

## Common mistakes

- Macros that hide business rules.
- Unpinned packages.

## Interview tip

Give one good use and one overuse.
`;

export const questions = [
  { id: 'dbt-q61', topic: 'dbt-l13', q: "A macro produces?", options: ["A server", "A dashboard", "A CSV", "SQL text"], answer: 3, exp: "Jinja renders the macro into SQL before the warehouse sees it." },
  { id: 'dbt-q62', topic: 'dbt-l13', q: "Which command installs packages?", options: ["dbt test", "dbt seed", "dbt deps", "git pull only"], answer: 2, exp: "dbt deps downloads the packages listed in the project." },
  { id: 'dbt-q63', topic: 'dbt-l13', q: "Why pin package versions?", options: ["To go faster", "Builds stay predictable", "To hide SQL", "To remove tests"], answer: 1, exp: "An unpinned package can change underneath you and alter results." },
  { id: 'dbt-q64', topic: 'dbt-l13', q: "Surprising behaviour? Look at?", options: ["The compiled SQL", "The logo", "The cluster name", "The README only"], answer: 0, exp: "The compiled file shows exactly what was sent to the warehouse." },
  { id: 'dbt-q65', topic: 'dbt-l13', q: "A sign of overuse?", options: ["SQL nobody can read", "One shared conversion", "A tested helper", "Pinned versions"], answer: 0, exp: "Templates that hide the query cost more than the repetition they remove." },
];

export const flashcards = [
  { id: 'dbt-f49', topic: 'dbt-l13', front: "Macro?", back: "Reusable SQL generator." },
  { id: 'dbt-f50', topic: 'dbt-l13', front: "Jinja?", back: "Templating language." },
  { id: 'dbt-f51', topic: 'dbt-l13', front: "Package?", back: "Shared macros." },
  { id: 'dbt-f52', topic: 'dbt-l13', front: "dbt deps?", back: "Install packages." },
];
