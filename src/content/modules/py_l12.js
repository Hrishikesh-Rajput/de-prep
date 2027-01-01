export const note = `
# Time without surprises

**In simple words:** Store one unambiguous instant, normally in UTC, and convert to local time when you report.

## The ChaiKart example

A sale at 01:00 on 1 March in Pune is still 28 February in UTC. Which day gets the money?

## 1. Types

| Type | Holds |
|---|---|
| date | a calendar day |
| datetime | day and time |
| timedelta | a length of time |

## 2. Aware and naive

A **naive** datetime has no time zone and can mean anything. An **aware** one carries its offset.

~~~python
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

now = datetime.now(timezone.utc)
local = now.astimezone(ZoneInfo("Asia/Kolkata"))
~~~

On Windows you may need the tzdata package for ZoneInfo.

## 3. Parsing and formatting

~~~python
datetime.fromisoformat("2027-03-01T01:00:00+05:30")
datetime.strptime("01/03/2027", "%d/%m/%Y")
~~~

Agree the format with the source. 01/03 could be 1 March or 3 January. ISO 8601, year first, avoids this.

## 4. Business day

Decide which time zone defines a day and apply it everywhere. India is UTC+5:30.

## 5. Ranges

Use a half-open range: from the start up to, but not including, the next day. Then nothing at 23:59:59.999 is lost.

## 6. Daylight saving

Some countries move their clocks, so a local day can have 23 or 25 hours. UTC does not.

## 7. Going deeper: Timestamps as numbers

A Unix timestamp counts seconds since the start of 1970 in UTC. Some systems send milliseconds, and mixing the two gives dates far in the future or in 1970. Check the magnitude when ingesting.

Measure durations with time.monotonic(), not the wall clock, which can jump when the machine synchronises its time.

## Common mistakes

- Mixing naive and aware values.
- Using the server's local time.
- BETWEEN with an end of midnight.

## Interview tip

Give the Pune midnight example.
`;

export const questions = [
  { id: 'py-q56', topic: 'py-l12', q: "A naive datetime lacks?", options: ["A year", "Minutes", "A time zone", "A type"], answer: 2, exp: "Correct answer: A time zone." },
  { id: 'py-q57', topic: 'py-l12', q: "Best practice for storing instants?", options: ["Server local time", "Text without year", "UTC with zone information", "Day number of week"], answer: 2, exp: "Correct answer: UTC with zone information." },
  { id: 'py-q58', topic: 'py-l12', q: "01:00 IST on 1 March is which UTC date?", options: ["1 March", "28 February", "2 March", "1 February"], answer: 1, exp: "Correct answer: 28 February." },
  { id: 'py-q59', topic: 'py-l12', q: "Which format is unambiguous?", options: ["2027-03-01", "01/03/27", "3/1", "March first"], answer: 0, exp: "Correct answer: 2027-03-01." },
  { id: 'py-q60', topic: 'py-l12', q: "A day's range is best written as?", options: ["Start to 23:59", "Only the hour", "Any time that month", "From start, below next day's start"], answer: 3, exp: "Correct answer: From start, below next day's start." },
];

export const flashcards = [
  { id: 'py-f45', topic: 'py-l12', front: "Aware datetime?", back: "Has a time zone." },
  { id: 'py-f46', topic: 'py-l12', front: "timedelta?", back: "A duration." },
  { id: 'py-f47', topic: 'py-l12', front: "ISO 8601?", back: "Year-month-day." },
  { id: 'py-f48', topic: 'py-l12', front: "Half-open range?", back: "Include start, exclude end." },
];
