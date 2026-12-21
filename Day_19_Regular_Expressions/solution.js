// Day 19: Regular Expressions

console.log("--- Task 1 ---");
const review = "I love JavaScript. JavaScript is fun, but javascript in small letters doesn't count.";
console.log(review.match(/JavaScript/g)); // Output: [ 'JavaScript', 'JavaScript' ]

console.log("--- Task 2 ---");
const address = "Room 12, floor 3";
console.log(address.match(/\d/g)); // Output: [ '1', '2', '3' ]

console.log("--- Task 3 ---");
// \b = start of a word, [A-Z] = one capital letter, [a-z]* = any small letters after it
const trip = "Asha and Ravi went to Paris in June.";
console.log(trip.match(/\b[A-Z][a-z]*\b/g)); // Output: [ 'Asha', 'Ravi', 'Paris', 'June' ]

console.log("--- Task 4 ---");
const prices = "Tickets cost 15 dollars, or 120 for a group of 10.";
console.log(prices.match(/\d+/g)); // Output: [ '15', '120', '10' ]

console.log("--- Task 5 ---");
// \( and \) are real brackets. The plain ( ) are the groups we want to capture.
const phonePattern = /\((\d{3})\) (\d{3})-(\d{4})/;
const phone = "Call us on (123) 456-7890 any time".match(phonePattern);
console.log(`Area code: ${phone[1]}`);      // Output: Area code: 123
console.log(`Central office: ${phone[2]}`); // Output: Central office: 456
console.log(`Line number: ${phone[3]}`);    // Output: Line number: 7890

console.log("--- Task 6 ---");
// [\w.]+ = letters, digits, _ or dots, then @, then the domain with at least one dot in it
const emailPattern = /^([\w.]+)@([\w-]+\.[\w.]+)$/;
const email = "asha.sharma@example.com".match(emailPattern);
console.log(`Username: ${email[1]}`); // Output: Username: asha.sharma
console.log(`Domain: ${email[2]}`);   // Output: Domain: example.com

console.log("--- Task 7 ---");
const firstWord = "Good morning, everyone".match(/^\w+/); // ^ = only at the very start
console.log(firstWord[0]); // Output: Good

console.log(/^Hello/.test("Hello there"));  // Output: true
console.log(/^Hello/.test("Oh, Hello!"));   // Output: false

console.log("--- Task 8 ---");
const lastWord = "See you tomorrow".match(/\w+$/); // $ = only at the very end
console.log(lastWord[0]); // Output: tomorrow

// Here the string ends with "!", not a word, so there's no match
console.log("Hello world!".match(/\w+$/)); // Output: null

console.log("--- Task 9 ---");
// One small regex per rule is much easier to read than one giant regex
function isStrongPassword(password) {
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password); // [^ ] means "anything NOT in here"
  return hasUpper && hasLower && hasDigit && hasSpecial;
}

console.log(isStrongPassword("Sunny#Day7")); // Output: true
console.log(isStrongPassword("sunnyday7"));  // Output: false

console.log("--- Task 10 ---");
// https?    = http, with an optional s
// :\/\/     = :// (each / needs a backslash inside a regex)
// [\w-]+    = a name like www or example
// (\.[\w-]+)+ = one or more .something parts, like .example.com
// (\/\S*)?  = an optional path like /blog/day-19 (\S means anything except a space)
const urlPattern = /^https?:\/\/[\w-]+(\.[\w-]+)+(\/\S*)?$/;

function isValidUrl(url) {
  return urlPattern.test(url);
}

console.log(isValidUrl("https://www.example.com"));       // Output: true
console.log(isValidUrl("http://example.com/blog/day-19")); // Output: true
console.log(isValidUrl("www.example.com"));               // Output: false

console.log("--- Task 11 ---");
const story = "The cat and the hat sat on the mat.";
const theWords = story.match(/\bthe\b/gi); // g = all of them, i = any case
console.log(`"the" appears ${theWords.length} times`); // Output: "the" appears 3 times
console.log(/pizza/.test(story)); // Output: false

console.log("--- Task 12 ---");
const hobbies = "I like swimming, running and reading books.";
console.log(hobbies.match(/\b\w+ing\b/g)); // Output: [ 'swimming', 'running', 'reading' ]

const journey = "Ravi took the bus home";
console.log(journey.match(/\b\w{4}\b/g)); // Output: [ 'Ravi', 'took', 'home' ]

const noNumbers = "Nothing to count here".match(/\d+/g) || [];
console.log(`Numbers found: ${noNumbers.length}`); // Output: Numbers found: 0

console.log("--- Task 13 ---");
const meeting = "Team meeting at 14:30 in room B";
const time = meeting.match(/(\d{2}):(\d{2})/);
console.log(`Hours: ${time[1]}, minutes: ${time[2]}`); // Output: Hours: 14, minutes: 30

const signups = ["ravi@example.com", "meera.joshi@school.example.org", "not-an-email"];
for (const signup of signups) {
  const parts = signup.match(emailPattern);
  if (parts) {
    console.log(`${parts[1]} uses ${parts[2]}`);
  } else {
    console.log(`"${signup}" isn't an email`);
  }
}
// Output:
// ravi uses example.com
// meera.joshi uses school.example.org
// "not-an-email" isn't an email

console.log("--- Task 14 ---");
const note = "The cat sat by the category list";
console.log(note.match(/cat/g));     // Output: [ 'cat', 'cat' ]
console.log(note.match(/\bcat\b/g)); // Output: [ 'cat' ]

// \? is a real question mark, and $ means it must be the last thing
const isQuestion = (sentence) => /\?$/.test(sentence);
console.log(isQuestion("Are we there yet?"));  // Output: true
console.log(isQuestion("We are there."));      // Output: false

console.log("--- Task 15 ---");
for (const password of ["Pa55word!", "password", "PASSWORD1!", "Tiger_2026"]) {
  console.log(`${password}: ${isStrongPassword(password) ? "strong" : "too weak"}`);
}
// Output:
// Pa55word!: strong
// password: too weak
// PASSWORD1!: too weak
// Tiger_2026: strong

for (const url of ["https://example.org/about", "https://example", "ftp://example.com"]) {
  console.log(`${url}: ${isValidUrl(url) ? "valid" : "not valid"}`);
}
// Output:
// https://example.org/about: valid
// https://example: not valid
// ftp://example.com: not valid
