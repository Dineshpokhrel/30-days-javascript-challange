# Day 20: LocalStorage and SessionStorage

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs. To see what's saved, open the Application tab (Chrome) or the Storage tab (Firefox).

## Today you'll learn

- Save data in the browser with `localStorage`, so it's still there tomorrow
- Use `sessionStorage` for data that only lasts while the tab is open
- Store objects by turning them into JSON text and back

## Lesson

### localStorage

`localStorage` is a small notebook the browser keeps for your page. Every entry has a key (its name) and a value. It stays saved after a reload, and even after you close the browser.
```js
localStorage.setItem("favouriteFruit", "mango");
console.log(localStorage.getItem("favouriteFruit")); // Output: mango

localStorage.removeItem("favouriteFruit");
console.log(localStorage.getItem("favouriteFruit")); // Output: null
```

### Saving objects as JSON

Storage can only hold text. `JSON.stringify` turns an object into text, and `JSON.parse` turns that text back into an object.
```js
const lessonPet = { name: "Biscuit", age: 3 };
localStorage.setItem("pet", JSON.stringify(lessonPet));
console.log(localStorage.getItem("pet")); // Output: {"name":"Biscuit","age":3}

const petAgain = JSON.parse(localStorage.getItem("pet"));
console.log(petAgain.name); // Output: Biscuit
```

### sessionStorage

`sessionStorage` has exactly the same methods. The difference is how long it remembers things.

| | `localStorage` | `sessionStorage` |
|---|---|---|
| After a reload | still there | still there |
| After closing the tab | still there | gone |
| In another tab | shared | each tab has its own |
```js
sessionStorage.setItem("step", "2 of 3");
console.log(sessionStorage.getItem("step")); // Output: 2 of 3
console.log(sessionStorage.length);          // Output: 1
```

### Remembering things on page load

Read the saved value when the page loads, and save again whenever it changes. Try it in the dashed box: type a name, reload, and it's still there.
```js
const demoName = document.getElementById("demo-name");
demoName.value = localStorage.getItem("demoName") || ""; // nothing saved yet means an empty box

demoName.addEventListener("input", () => {
  localStorage.setItem("demoName", demoName.value); // Type "Asha", reload, and the box still says Asha
});
```

## Watch out

- **Saving an object without JSON** stores the useless text `[object Object]`.
  ```js
  localStorage.setItem("lessonUser", { name: "Asha" });
  console.log(localStorage.getItem("lessonUser")); // Output: [object Object]
  ```
- **Numbers come back as text.** Turn them back with `Number()` before doing maths.
  ```js
  localStorage.setItem("lessonVisits", 1);
  console.log(localStorage.getItem("lessonVisits") + 1);         // Output: 11
  console.log(Number(localStorage.getItem("lessonVisits")) + 1); // Output: 2
  ```
- **A missing key gives `null`**, so check before you use what you read.
  ```js
  const nobody = JSON.parse(localStorage.getItem("nobodySavedThis"));
  console.log(nobody); // Output: null
  // console.log(nobody.name); // TypeError: Cannot read properties of null (reading 'name')
  ```

## Tasks

1. Save a string to `localStorage` and read it back. Log the value.
2. Save an object to `localStorage` by turning it into a JSON string. Read it back, parse it, and log it.
3. Make a simple form that saves what the user types (such as a name and email) to `localStorage` when it's submitted. Read the saved data and show it when the page loads.
4. Remove an item from `localStorage`. Log the `localStorage` content before and after.
5. Save a string to `sessionStorage` and read it back. Log the value.
6. Save an object to `sessionStorage` by turning it into a JSON string. Read it back, parse it, and log it.
7. Make a simple form that saves what the user types (such as a name and email) to `sessionStorage` when it's submitted. Read the saved data and show it when the page loads.
8. Remove an item from `sessionStorage`. Log the `sessionStorage` content before and after.
9. Write a function that takes a key and a value and saves the value to both `localStorage` and `sessionStorage`. Read the value back from both and log it.
10. Write a function that clears everything from both `localStorage` and `sessionStorage`. Check that both are empty.
11. **LocalStorage script:** save, read and remove items in `localStorage`, and show the saved data when the page loads.
12. **SessionStorage script:** save, read and remove items in `sessionStorage`, and show the saved data when the page loads.
13. **Storage comparison script:** save data to both `localStorage` and `sessionStorage`, read it back, and compare the results.
14. **Clear storage script:** clear everything from both `localStorage` and `sessionStorage`, and check that it worked.

Answers: [solution.js](solution.js), with the page in [index.html](index.html). Fill in the page, then reload it to see what's remembered.

## Quiz

1. You save something in `sessionStorage`, close the tab, then open the page again. Is it still there?
2. Why do you need `JSON.stringify` to save an object?
3. What does `localStorage.getItem("score") + 1` give you if `"score"` holds `5`?

<details><summary>Answers</summary>

1. No. `sessionStorage` is cleared when the tab closes. `localStorage` would still have it.
2. Storage only holds text. Without `JSON.stringify`, the object is saved as `[object Object]`.
3. `"51"`, because the stored value comes back as the text `"5"`. Use `Number(localStorage.getItem("score")) + 1` to get `6`.

</details>

## Next

[Day 21: LeetCode Easy](../Day_21_LeetCode_Easy/)
