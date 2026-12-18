// Day 12: Error Handling - solutions
// Run: node solution.js
//
// Like Day 11, every task is a function, and the runner at the bottom runs them one at a time.
// We log errors with console.log so they show up in order with everything else.
// (console.error works too, and browsers show it in red.)

// Task 1: Write a function that throws an error on purpose, and handle it with try/catch.
function openSecretDoor() {
  throw new Error("The door is locked");
}
function task1() {
  try {
    openSecretDoor();
  } catch (error) {
    console.log("Couldn't get in:", error.message); // Output: Couldn't get in: The door is locked
  }
}

// Task 2: Divide two numbers, and throw an error if the second one is zero.
function sharePizza(slices, people) {
  if (people === 0) {
    throw new Error("Can't share a pizza between zero people");
  }
  return slices / people;
}
function task2() {
  try {
    console.log("Slices each:", sharePizza(8, 4)); // Output: Slices each: 2
    console.log("Slices each:", sharePizza(8, 0)); // throws, so nothing is logged here
  } catch (error) {
    console.log("Oops:", error.message); // Output: Oops: Can't share a pizza between zero people
  }
}

// Task 3: Log a message in try, catch and finally to see the order they run in.
function task3() {
  try {
    console.log("1. try: starting the washing machine"); // Output: 1. try: starting the washing machine
    throw new Error("the door is open");
  } catch (error) {
    console.log("2. catch:", error.message); // Output: 2. catch: the door is open
  } finally {
    console.log("3. finally: tidying up"); // Output: 3. finally: tidying up
  }
}

// Task 4: Create a custom error class that extends Error, throw one, and handle it.
// Giving it a name means it says "TooColdError" instead of just "Error" when it's printed.
class TooColdError extends Error {
  name = "TooColdError";
}
function checkTemperature(degrees) {
  if (degrees < 15) {
    throw new TooColdError(`${degrees} degrees is too cold for a picnic`);
  }
  return "Picnic time!";
}
function task4() {
  try {
    checkTemperature(9);
  } catch (error) {
    console.log(`${error.name}: ${error.message}`); // Output: TooColdError: 9 degrees is too cold for a picnic
  }
}

// Task 5: Check user input, and throw a custom error if it's no good.
class ValidationError extends Error {
  name = "ValidationError";
}
function checkUsername(username) {
  if (username === "") {
    throw new ValidationError("Username can't be empty");
  }
  return `Welcome, ${username}!`;
}
function task5() {
  try {
    console.log(checkUsername("asha")); // Output: Welcome, asha!
    console.log(checkUsername(""));
  } catch (error) {
    if (error instanceof ValidationError) {
      console.log("Please fix this:", error.message); // Output: Please fix this: Username can't be empty
    } else {
      console.log("Something unexpected went wrong");
    }
  }
}

// Task 6: Create a promise that randomly resolves or rejects, and handle the rejection with .catch().
// The random number is a parameter, so we can pass one in and see both outcomes every time.
// Call flipCoin() with nothing and it really is random.
function flipCoin(roll = Math.random()) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (roll >= 0.5) {
        resolve("Heads, you win!");
      } else {
        reject(new Error("Tails, you lose"));
      }
    }, 100);
  });
}
function task6() {
  return flipCoin(0.8)
    .then((message) => console.log(message)) // Output: Heads, you win!
    .then(() => flipCoin(0.2))
    .then((message) => console.log(message)) // skipped, because this flip rejected
    .catch((error) => console.log("Bad luck:", error.message)); // Output: Bad luck: Tails, you lose
}

// Task 7: Use try/catch in an async function with a promise that randomly resolves or rejects.
async function task7() {
  try {
    const result = await flipCoin(0.3);
    console.log(result);
  } catch (error) {
    console.log("Caught with try/catch:", error.message); // Output: Caught with try/catch: Tails, you lose
  }
}

// A pretend fetch so these answers work offline. Like the real one, it:
// - rejects with "fetch failed" when it can't reach the website at all
// - answers with ok: false and status 404 when the website is there but the page isn't
const fakeWebsite = {
  "https://shop.example/menu": ["tea", "coffee", "cake"],
};
function fakeFetch(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!url.startsWith("https://shop.example/")) {
        reject(new TypeError("fetch failed"));
      } else if (fakeWebsite[url] === undefined) {
        resolve({ ok: false, status: 404 });
      } else {
        resolve({ ok: true, status: 200, json: () => Promise.resolve(fakeWebsite[url]) });
      }
    }, 100);
  });
}

// Task 8: Fetch from an invalid URL and handle the error with .catch().
function task8() {
  return fakeFetch("https://this-site-does-not-exist.example/data")
    .then((response) => response.json())
    .catch((error) => console.log("Couldn't load the data:", error.message)); // Output: Couldn't load the data: fetch failed
  // The real thing (it fails on purpose):
  // return fetch("https://this-site-does-not-exist.example/data")
  //   .then((response) => response.json())
  //   .catch((error) => console.log("Couldn't load the data:", error.message));
}

// Task 9: Fetch from an invalid URL inside an async function, and handle the error with try/catch.
async function task9() {
  try {
    const response = await fakeFetch("https://this-site-does-not-exist.example/data");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("No luck with await either:", error.message); // Output: No luck with await either: fetch failed
  }
}

// Task 10: Show error handling with try, catch and finally.
// JSON.parse turns text into an object, and it throws if the text isn't valid JSON.
function task10() {
  const savedSettings = "{ volume: 7 }"; // looks fine, but JSON needs quotes around "volume"
  try {
    const settings = JSON.parse(savedSettings);
    console.log("Volume is", settings.volume);
  } catch (error) {
    console.log("Couldn't read the settings:", error.name); // Output: Couldn't read the settings: SyntaxError
    console.log("Using the default volume, 5"); // Output: Using the default volume, 5
  } finally {
    console.log("Settings check finished"); // Output: Settings check finished
  }
}

// Task 11: Create and throw custom errors, and handle them with try/catch.
// Two kinds of error, so the catch can react differently to each.
class NotFoundError extends Error {
  name = "NotFoundError";
}
class NoPermissionError extends Error {
  name = "NoPermissionError";
}
function openFile(fileName) {
  if (fileName === "diary.txt") {
    throw new NoPermissionError(`${fileName} is private`);
  }
  if (fileName !== "notes.txt") {
    throw new NotFoundError(`There's no file called ${fileName}`);
  }
  return `Opened ${fileName}`;
}
function tryToOpen(fileName) {
  try {
    console.log(openFile(fileName));
  } catch (error) {
    if (error instanceof NotFoundError) {
      console.log("Check the spelling.", error.message);
    } else if (error instanceof NoPermissionError) {
      console.log("Hands off!", error.message);
    } else {
      throw error; // not one of ours, so pass it on
    }
  }
}
function task11() {
  tryToOpen("notes.txt");
  tryToOpen("diary.txt");
  tryToOpen("nots.txt");
}
// Output:
// Opened notes.txt
// Hands off! diary.txt is private
// Check the spelling. There's no file called nots.txt

// Task 12: Handle promise errors with .catch() and with try/catch in async functions.
function payWithCard(amount, balance) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (amount > balance) {
        reject(new Error(`Card declined: ${amount} is more than ${balance}`));
      } else {
        resolve(`Paid ${amount}`);
      }
    }, 100);
  });
}
async function task12() {
  await payWithCard(30, 20).catch((error) => console.log(".catch says:", error.message)); // Output: .catch says: Card declined: 30 is more than 20
  try {
    console.log(await payWithCard(15, 20)); // Output: Paid 15
    console.log(await payWithCard(50, 20));
  } catch (error) {
    console.log("try/catch says:", error.message); // Output: try/catch says: Card declined: 50 is more than 20
  }
}

// Task 13: Handle the errors you get when you fetch from invalid URLs.
// A bad website rejects, but a missing page on a real website doesn't, so we check response.ok too.
async function loadPage(url) {
  try {
    const response = await fakeFetch(url);
    if (!response.ok) {
      throw new Error(`Page not found (status ${response.status})`);
    }
    const data = await response.json();
    console.log("Loaded:", data);
  } catch (error) {
    console.log(`Couldn't load ${url}:`, error.message);
  }
}
async function task13() {
  await loadPage("https://shop.example/menu");    // Output: Loaded: [ 'tea', 'coffee', 'cake' ]
  await loadPage("https://shop.example/secret");  // Output: Couldn't load https://shop.example/secret: Page not found (status 404)
  await loadPage("https://not-a-shop.example/");  // Output: Couldn't load https://not-a-shop.example/: fetch failed
}

// Run the tasks one at a time, waiting for each to finish before starting the next.
async function runAllTasks() {
  const tasks = [task1, task2, task3, task4, task5, task6, task7, task8, task9, task10, task11, task12, task13];
  for (let index = 0; index < tasks.length; index++) {
    console.log(`--- Task ${index + 1} ---`);
    await tasks[index]();
  }
}
runAllTasks();
