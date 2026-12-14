# Course Template

Every day uses the same short, cheat-sheet layout. Follow it when you write or rewrite a day.

## Files

```
Day_05_Functions/
├── README.md      the lesson, tasks and quiz
├── solution.js    answers to the tasks
└── index.html     browser days only (DOM, events, storage, projects)
```

The modules day (Day 13) is the one exception. It uses `solution.mjs` plus a few small `.mjs` files that it imports, with the Run line `node solution.mjs`. A README block that shows one of those files starts with its name, like `// kitchen.mjs`, and `tools/verify.js` checks it matches the real file.

## README layout

Aim for about **100 lines**. Use these sections in this order:

1. **Title** and one line under it: ``Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)``. Browser days use a different line (see [Browser days](#browser-days)).
2. **Today you'll learn**: 3 bullets.
3. **Lesson**: one `###` heading per topic. Each topic gets 1 to 2 plain sentences and one short code block. Show output as `// Output:` comments, with no separate output blocks and no ASCII drawings.
4. **Watch out**: 2 or 3 common mistakes in total. Each one is a single line plus a tiny code example.
5. **Tasks**: a numbered list. Point to `solution.js` for the answers.
6. **Quiz**: 3 questions, with all the answers in one `<details>`.
7. **Next**: a link to the next day.

### Skeleton

````markdown
# Day 05: Functions

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- ...
- ...
- ...

## Lesson

### Topic name

One or two plain sentences.
```js
console.log("hi"); // Output: hi
```

## Watch out

- **Short name of the mistake.** One line on what goes wrong and the fix.
  ```js
  const x = 1;
  x = 2; // TypeError: Assignment to constant variable.
  ```

## Tasks

1. ...

Answers: [solution.js](solution.js)

## Quiz

1. ...

<details>
<summary>Answers</summary>

1. ...

</details>

## Next

[Day 06: Arrays](../Day_06_Arrays/)
````

## solution.js

- One `// Task N:` comment with the task text, then the answer.
- Short comments only where the why isn't obvious.
- Show output as `// Output:` comments on the line that prints it.
- Lines that cause an error stay commented out, with the error in a comment: `// x = 2; // TypeError: ...`

## Browser days

Days that work with web pages (DOM, events, storage and the projects) run in the browser instead of Node.

- **Files:** `README.md`, `solution.js`, and a small, plain `index.html` with the elements the tasks change. Put `<script src="solution.js"></script>` at the end of `<body>`, so every element exists when the script runs.
- **Run line:** `Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs.`
- **Lesson comments:** say what changes on the page, such as `// The heading now says "Hello"`. Keep `// Output:` for what `console.log` prints.
- **Playground:** give `index.html` a small box that only the Lesson examples use and `solution.js` never touches, so students can paste any example into the Console. Lesson examples must not reuse a top-level name from `solution.js`, or the Console says it's "already declared".
- **Page checks:** `tools/checks/<day folder>.js` lists what should be true after `solution.js` runs, such as "the heading says X" or "clicking Like changes the message". `tools/verify.js` loads `index.html` in jsdom (a pretend browser), runs the code, then runs these checks. Each check gets `(document, window, consoleLines, reload)`: `reload(window)` loads the page again with its saved storage, like F5, and `reload(window, { newTab: true })` keeps only `localStorage`. Run `npm install` inside `tools/` once before checking a browser day.
- **Storage days:** the page starts with nothing saved, and `// Output:` comments show that very first visit. Never clear storage on page load, or nothing can be remembered.

## Project days

Days 24 to 30 build one small app each. They follow the browser-day rules, with these changes:

- **Files:** `README.md`, `index.html`, `style.css` and `solution.js`. Plain HTML, CSS and JavaScript: no frameworks, no build tools.
- **README layout:** title, Run line, "What we're building" (one sentence and a text picture of the layout), "New tools in this project" (any small built-in that no earlier day taught, one line each), then 4 to 6 steps. Each step says what to add, shows the code, and ends with "**You should now see** ...". After the steps come Tasks (every old task, each with the step that builds it), "Ideas to try next" (3 bullets), Quiz and Next.
- **Length:** about 150–200 lines. Steps show only the key code, 10–25 lines each, and say "Full code in solution.js" (or style.css, index.html). The complete files are the answers.
- **Step code:** start each block with the file it belongs to: `// solution.js`, `/* style.css */` or `<!-- index.html -->`. The checker doesn't run these blocks. It checks that every line of each one really is in that file, so the README can't drift from the code. To leave lines out, put a line that's only `// ...` (or `/* ... */`, `<!-- ... -->`) where they were: the parts around it must still appear in the file, in the same order. Write the steps so each one only adds code, never changes an earlier step's code. No playground box is needed.
- **Code that can't run here:** a sketch that needs something we don't have (a server, an npm library) starts with `// not run: <the reason>`. The checker skips it, so keep it short and say plainly that the learner doesn't need to run it.
- **The internet:** use free APIs that need no key. The page checks file exports `{ setup, checks }`: `setup(window)` swaps `fetch` for a fake one with made-up answers, so the checker never goes online. Checks can be `async` and wait for the fake answers. Check the happy path, the loading message and every error message.

## Rules

- Plain words first, then code. Keep examples short.
- Every `// Output:` comment must match a real run exactly. Errors show only the error line, such as `// TypeError: Assignment to constant variable.`
- When one line prints several times (a `console.log` inside a loop), put `// Output:` on its own line after the code, then one `// ` line per printed line:

  ```js
  for (let lap = 1; lap <= 2; lap++) {
    console.log("Lap", lap);
  }
  // Output:
  // Lap 1
  // Lap 2
  ```
- In async code (timers, promises), the output order isn't the line order. Put a `// Output:` block at the end that shows what really prints, and keep delays under 1 second. In `solution.js`, make each task a function that returns a promise and run them one at a time from a small runner at the bottom, so the logs don't get mixed up. Never depend on the internet: use a fake `fetch` built with `setTimeout`, and put a real `fetch` example in comments.
- Never use a feature from a later day. Check the day list in the root [README](README.md).
- Check a day before you commit it: `node tools/verify.js Day_01_Variables_And_DataTypes`

## Writing style

Write like a friendly teacher sitting next to the learner.

**Code**

- Use simple, natural names that say what the value is: `score`, `userName`, `pets`. Avoid `myVariable`, `str`, `obj`, `x`.
- No clever tricks. If there's a short way and an obvious way, use the obvious way.

**Comments**

- Explain the *why* in a few words of casual, plain English: `// let, because the score will change`.
- Don't comment lines that already say what they do. `console.log(score);` needs no comment.
- Don't use the same comment wording over and over, and don't sound like a robot. Read each comment out loud: it should sound like something a person would say.

**Commit messages**

- Short and human: `Day 02: operators made simple`, `Fix typo in Day 05 quiz`.
- One line is usually enough. No long bullet lists and no AI attribution lines (such as `Co-Authored-By`).
