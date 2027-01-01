export const note = `
# Cleaning data

**In simple words:** Real text is messy. Trim it, make the case consistent, and check its shape.

## The ChaiKart example

The same city arrives as "pune", "Pune " and "PUNE".

## 1. String methods

| Method | Does |
|---|---|
| strip() | removes space at the ends |
| lower(), casefold() | consistent case |
| split(), join() | break and rebuild |
| replace() | swap text |
| startswith() | test the beginning |

~~~python
city = raw.strip().casefold().title()
~~~

Prefer these when they are enough. They are easier to read.

## 2. Regular expressions

A pattern describes a shape of text.

| Pattern | Matches |
|---|---|
| \\d | a digit |
| \\D | not a digit |
| \\s | white space |
| + | one or more |
| {10} | exactly ten |

~~~python
import re
digits = re.sub(r"\\D", "", "+91 98220-12345")
ok = re.fullmatch(r"\\d{10}", digits[-10:]) is not None
~~~

Use raw strings, written with r before the quote, so backslashes reach the pattern. fullmatch checks the whole value; search finds a match anywhere.

## 3. Mapping known variants

For spellings such as Bombay and Mumbai, keep a dictionary or reference table. A pattern cannot know they are the same place.

## 4. Keep the raw value

Store the original beside the cleaned one so a bad rule can be fixed and rerun.

## 5. Unicode

Names can use any script. Read files as UTF-8 and do not assume only English letters.

## 6. Going deeper: When patterns become a problem

A long regular expression is hard to review. Name parts, use the verbose flag to add comments, and keep test cases for values that should and should not match.

Some patterns with nested repetition can take extremely long on crafted input, so be careful with text from outside users. Often two simple checks are clearer and safer than one clever pattern.

## Common mistakes

- Forgetting that strings do not change in place.
- Using search where the whole value must match.

## Interview tip

Normalise, validate, and send what fails to a reject list.
`;

export const questions = [
  { id: 'py-q61', topic: 'py-l13', q: "strip() removes?", options: ["All vowels", "Digits", "Duplicate rows", "Space at both ends"], answer: 3, exp: "Correct answer: Space at both ends." },
  { id: 'py-q62', topic: 'py-l13', q: "Which checks the whole string?", options: ["search", "findall", "fullmatch", "split"], answer: 2, exp: "Correct answer: fullmatch." },
  { id: 'py-q63', topic: 'py-l13', q: "In a pattern, \\d means?", options: ["A dot", "A digit", "A space", "Any letter"], answer: 1, exp: "Correct answer: A digit." },
  { id: 'py-q64', topic: 'py-l13', q: "raw.strip() on a string does what to raw?", options: ["Nothing, it returns a new string", "Changes raw", "Deletes raw", "Sorts raw"], answer: 0, exp: "Correct answer: Nothing, it returns a new string." },
  { id: 'py-q65', topic: 'py-l13', q: "How to treat Bombay and Mumbai as one?", options: ["A mapping table", "A digit pattern", "strip()", "Upper case"], answer: 0, exp: "Correct answer: A mapping table." },
];

export const flashcards = [
  { id: 'py-f49', topic: 'py-l13', front: "strip?", back: "Trim ends." },
  { id: 'py-f50', topic: 'py-l13', front: "casefold?", back: "Case-insensitive form." },
  { id: 'py-f51', topic: 'py-l13', front: "re.sub?", back: "Replace by pattern." },
  { id: 'py-f52', topic: 'py-l13', front: "fullmatch?", back: "Whole value must fit." },
];
