# Day 19: Regular Expressions

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Write a regular expression (regex) to describe a pattern in text
- Find matches with `test` and `match`, and pull parts out with groups
- Check whole strings, like passwords and URLs, with `^` and `$`

## Lesson

### What a regex is

A regex is a pattern written between two slashes. `test` tells you whether a string contains the pattern. Add `i` after the last slash to ignore upper and lower case.
```js
const catPattern = /cat/;
console.log(catPattern.test("my cat is asleep")); // Output: true
console.log(catPattern.test("my dog is asleep")); // Output: false
console.log(/CAT/i.test("my cat is asleep"));     // Output: true
```

### Finding every match

`match` with the `g` flag (global) gives you an array of every match. Special codes stand for kinds of characters, and a quantifier after one says how many.

| Code | Means | Quantifier | Means |
|---|---|---|---|
| `\d` | a digit | `+` | one or more |
| `\w` | a letter, digit or `_` | `*` | zero or more |
| `\s` | a space | `?` | zero or one |
| `[A-Z]` | any letter A to Z | `{3}` | exactly 3 |
| `.` | any character | `{2,}` | 2 or more |

```js
const order = "3 pizzas and 12 drinks";
console.log(order.match(/\d/g));  // Output: [ '3', '1', '2' ]
console.log(order.match(/\d+/g)); // Output: [ '3', '12' ]
console.log(order.match(/[a-z]{5,}/g)); // Output: [ 'pizzas', 'drinks' ]
```

### Groups

Brackets `( )` capture part of a match. Without `g`, `match` gives you the whole match at `[0]` and each group after it, at `[1]`, `[2]` and so on.
```js
const date = "Party on 2026-12-31";
const parts = date.match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(parts[0]); // Output: 2026-12-31
console.log(parts[1]); // Output: 2026
console.log(parts[3]); // Output: 31
```

### Start, end and word edges

`^` means the start of the string, `$` the end, and `\b` the edge of a word. Use `^` and `$` together to check that the whole string fits the pattern, not just a piece of it.
```js
const pinCode = /^\d{4}$/; // exactly 4 digits, nothing else
console.log(pinCode.test("2580"));   // Output: true
console.log(pinCode.test("25800")); // Output: false

console.log(/\bcat\b/.test("concatenate")); // Output: false
```

## Watch out

- **`match` gives `null` when nothing matches**, not an empty array. Add `|| []` before you use the result.
  ```js
  const digits = "no numbers here".match(/\d/g) || [];
  console.log(digits.length); // Output: 0
  // console.log("no numbers here".match(/\d/g).length); // TypeError: Cannot read properties of null (reading 'length')
  ```
- **`.` means "any character".** To match a real dot, write `\.`.
  ```js
  console.log(/3.14/.test("3514"));  // Output: true
  console.log(/3\.14/.test("3514")); // Output: false
  ```
- **Without `g`, `match` stops at the first match** and adds extra details to the array.
  ```js
  console.log("a1 b2".match(/\d/g)); // Output: [ '1', '2' ]
  console.log("a1 b2".match(/\d/));  // Output: [ '1', index: 1, input: 'a1 b2', groups: undefined ]
  ```

## Tasks

1. Write a regex that matches a simple pattern, such as every "JavaScript" in a string. Log the matches.
2. Write a regex that matches every digit in a string. Log the matches.
3. Write a regex that matches every word in a string that starts with a capital letter. Log the matches.
4. Write a regex that matches every run of one or more digits in a string. Log the matches.
5. Write a regex that captures the area code, central office code and line number from a US phone number like `(123) 456-7890`. Log the captures.
6. Write a regex that captures the username and domain from an email address. Log the captures.
7. Write a regex that matches a word only if it's at the start of a string. Log the matches.
8. Write a regex that matches a word only if it's at the end of a string. Log the matches.
9. Write a regex check for a simple password: at least one uppercase letter, one lowercase letter, one digit and one special character. Log whether the password is valid.
10. Write a regex that checks a URL. Log whether the URL is valid.
11. **Basic regex script:** use regexes to match simple patterns, and log the matches.
12. **Character classes and quantifiers script:** use regexes to match words with particular features, and log the matches.
13. **Grouping and capturing script:** use regexes to capture parts of a string, such as phone numbers and email addresses, and log the captures.
14. **Assertions and boundaries script:** use regexes to match words at particular places in a string, and log the matches.
15. **Validation script:** use regexes to check passwords and URLs, and log whether they're valid.

Answers: [solution.js](solution.js)

## Quiz

1. What's the difference between `/\d/g` and `/\d+/g` on `"room 404"`?
2. Why does `/^\d{4}$/` reject `"25800"` when `/\d{4}/` accepts it?
3. What does `"hi".match(/\d/g)` give you?

<details><summary>Answers</summary>

1. `/\d/g` finds each digit on its own: `[ '4', '0', '4' ]`. `/\d+/g` grabs the digits together: `[ '404' ]`.
2. `^` and `$` make the whole string fit the pattern. Without them, any 4 digits inside the string are enough.
3. `null`, because there are no digits.

</details>

## Next

[Day 20: LocalStorage and SessionStorage](../Day_20_LocalStorage_and_SessionStorage/)
