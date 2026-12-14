# Course Template

Every day uses the same short, cheat-sheet layout. Follow it when you write or rewrite a day.

## Files

```
Day_05_Functions/
├── README.md      the lesson, tasks and quiz
├── solution.js    answers to the tasks
└── index.html     browser days only (DOM, events, storage, projects)
```

## README layout

Aim for about **100 lines**. Use these sections in this order:

1. **Title** and one line under it: ``Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)``. Browser days say "Run: open `index.html`" instead.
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

## Rules

- Plain words first, then code. Keep examples short.
- Every `// Output:` comment must match a real run exactly. Errors show only the error line, such as `// TypeError: Assignment to constant variable.`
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
