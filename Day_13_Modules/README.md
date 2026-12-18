# Day 13: Modules

Run: `node solution.mjs` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Split code across files with `export` and `import`
- Use named exports, a default export, and `import * as`
- Use modules other people wrote, built into Node or from npm

## Lesson

### What a module is

A module is a JavaScript file that shares some of its code with other files. Mark what to share with `export`. Files ending in `.mjs` tell Node to treat them as modules. Here's `kitchen.mjs` from this folder:
```js
// kitchen.mjs
export const ovenTemperature = 220;

export function bake(food) {
  return `Baking ${food} at ${ovenTemperature} degrees`;
}

export default function serve(food) {
  return `Here's your ${food}!`;
}
```

### Named exports

Anything exported by its name is a named export. Import it with the same name inside `{ }`. Paths to your own files start with `./` and include the `.mjs` ending.
```js
import { bake, ovenTemperature } from "./kitchen.mjs";
console.log(bake("bread"));   // Output: Baking bread at 220 degrees
console.log(ovenTemperature); // Output: 220
```

### Default exports

A file can have one `export default`, its main thing. Import it without `{ }`, under any name you like. A default and named imports can share one line.
```js
import serve, { bake } from "./kitchen.mjs"; // default first, then the named ones in { }
console.log(serve("pizza"));  // Output: Here's your pizza!
console.log(bake("cookies")); // Output: Baking cookies at 220 degrees
```

### Importing everything

`import * as` gathers every export into one object, so `kitchen.bake` always shows where `bake` came from.
```js
import * as kitchen from "./kitchen.mjs";
console.log(kitchen.ovenTemperature); // Output: 220
console.log(kitchen.bake("muffins")); // Output: Baking muffins at 220 degrees
```

### Modules other people wrote

Node has built-in modules, imported with a `node:` name. Packages from npm, like lodash, are installed with `npm install lodash` and imported by their name. Neither one starts with `./`.
```js
import { extname } from "node:path";
console.log(extname("holiday-photo.jpg")); // Output: .jpg

// After running `npm install lodash` in a project of your own:
// import { chunk } from "lodash";
// console.log(chunk([1, 2, 3, 4], 2)); // [ [ 1, 2 ], [ 3, 4 ] ]
```

## Watch out

- **A misspelled import name stops the file before any of it runs.**
  ```js
  import { bak } from "./kitchen.mjs"; // SyntaxError: The requested module './kitchen.mjs' does not provide an export named 'bak'
  ```
- **No `{ }` means the default export**, whatever name you write.
  ```js
  import bake from "./kitchen.mjs"; // this is really serve, the default export
  console.log(bake("bread"));       // Output: Here's your bread!
  ```

## Tasks

1. Create a module that exports a function to add two numbers. Import it and use it in another file.
2. Create a module that exports a person object with properties and methods. Import it and use it in another file.
3. Create a module that exports several functions as named exports. Import them and use them in another file.
4. Create a module that exports one function as its default export. Import it and use it in another file.
5. Create a module that exports several constants and functions. Import the whole module as one object and use its properties.
6. Install a third-party module (for example, lodash) with npm. Import one of its functions and use it.
7. Install a third-party module (for example, axios) with npm. Use it to make a network request.
8. *(Optional)* Use a module bundler, such as webpack, Parcel or esbuild, to join several files into one.
9. **Basic module script:** create a module that exports a function, and import it in another file.
10. **Named and default exports script:** show named and default exports being used together.
11. **Third-party module script:** install lodash and axios with npm, then import and use them.
12. **Bundling script** *(optional)*: bundle your files with a module bundler.

Answers: [solution.mjs](solution.mjs), which imports the other `.mjs` files in this folder. Tasks 6, 7, 8, 11 and 12 need npm, so their answers are written out in comments for you to try in a folder of your own.

## Quiz

1. How many default exports can one file have?
2. What's wrong with `import { bake } from "kitchen.mjs";`?
3. How do you import everything a module exports as one object?

<details><summary>Answers</summary>

1. One. It can have as many named exports as it likes.
2. It's missing `./`, so Node goes looking for an npm package called `kitchen.mjs` instead of your file.
3. `import * as kitchen from "./kitchen.mjs";`

</details>

## Next

[Day 14: Classes](../Day_14_Classes/)
