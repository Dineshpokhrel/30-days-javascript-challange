// Day 03: Control Structures - solutions
// Run: node solution.js
// Try changing the numbers at the top of each task to see the other branches run.

console.log("--- Task 1 ---");
// Task 1: Check if a number is positive, negative or zero, and log the result.
const bankBalance = -20;
if (bankBalance > 0) {
  console.log("Your balance is positive");
} else if (bankBalance < 0) {
  console.log("Your balance is negative"); // Output: Your balance is negative
} else {
  console.log("Your balance is exactly zero");
}

console.log("--- Task 2 ---");
// Task 2: Check if a person is old enough to vote (age >= 18) and log the result.
const age = 17;
if (age >= 18) {
  console.log("You can vote");
} else {
  console.log("Not old enough to vote yet"); // Output: Not old enough to vote yet
}

console.log("--- Task 3 ---");
// Task 3: Find the largest of three numbers using nested if/else.
const ashaScore = 82;
const raviScore = 95;
const meeraScore = 77;
// First see who wins between Asha and Ravi, then check the winner against Meera.
if (ashaScore >= raviScore) {
  if (ashaScore >= meeraScore) {
    console.log("Top score:", ashaScore);
  } else {
    console.log("Top score:", meeraScore);
  }
} else {
  if (raviScore >= meeraScore) {
    console.log("Top score:", raviScore); // Output: Top score: 95
  } else {
    console.log("Top score:", meeraScore);
  }
}

console.log("--- Task 4 ---");
// Task 4: Use switch to turn a number (1 to 7) into a day of the week and log the day name.
const dayNumber = 3;
let dayName; // let, because the switch fills it in below
switch (dayNumber) {
  case 1:
    dayName = "Sunday"; // we start the week on Sunday, like most calendars
    break;
  case 2:
    dayName = "Monday";
    break;
  case 3:
    dayName = "Tuesday";
    break;
  case 4:
    dayName = "Wednesday";
    break;
  case 5:
    dayName = "Thursday";
    break;
  case 6:
    dayName = "Friday";
    break;
  case 7:
    dayName = "Saturday";
    break;
  default:
    dayName = "not a real day";
}
console.log("Day", dayNumber, "is", dayName); // Output: Day 3 is Tuesday

console.log("--- Task 5 ---");
// Task 5: Use switch to give a grade (A, B, C, D or F) based on a score and log the grade.
const testScore = 85;
// switch only matches exact values, so we turn 85 into 8 (the "tens") and switch on that.
const tens = (testScore - testScore % 10) / 10;
let grade;
switch (tens) {
  case 10: // a perfect 100 gets an A too
  case 9:
    grade = "A";
    break;
  case 8:
    grade = "B";
    break;
  case 7:
    grade = "C";
    break;
  case 6:
    grade = "D";
    break;
  default:
    grade = "F";
}
console.log("A score of", testScore, "gets a", grade); // Output: A score of 85 gets a B

console.log("--- Task 6 ---");
// Task 6: Use the ternary operator to check if a number is even or odd and log the result.
const eggs = 7;
// Even numbers have nothing left over when you split them into pairs.
const eggsAre = eggs % 2 === 0 ? "even" : "odd";
console.log(eggs, "is", eggsAre); // Output: 7 is odd

console.log("--- Task 7 ---");
// Task 7: Check if a year is a leap year using several conditions, and log the result.
const year = 2024;
// Every 4 years, except the 100s, unless it's also a 400 (so 2000 was one, but 1900 wasn't).
const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
if (isLeapYear) {
  console.log(year, "is a leap year"); // Output: 2024 is a leap year
} else {
  console.log(year, "is not a leap year");
}

console.log("--- Task 8 ---");
// Task 8: Number check script, positive, negative or zero with if/else.
const goalDifference = 0; // this time we try the zero branch
if (goalDifference > 0) {
  console.log("The number is positive");
} else if (goalDifference < 0) {
  console.log("The number is negative");
} else {
  console.log("The number is zero"); // Output: The number is zero
}

console.log("--- Task 9 ---");
// Task 9: Voting script, check if a person can vote based on their age.
const visitorAge = 18; // exactly 18 counts, because we use >= and not >
if (visitorAge >= 18) {
  console.log("Welcome, you can vote"); // Output: Welcome, you can vote
} else {
  console.log("Come back when you're 18");
}

console.log("--- Task 10 ---");
// Task 10: Day of the week script, use switch to turn 1 to 7 into a day name.
// Same idea as Task 4, with each case squeezed onto one line.
const today = 7;
let todayName;
switch (today) {
  case 1: todayName = "Sunday"; break;
  case 2: todayName = "Monday"; break;
  case 3: todayName = "Tuesday"; break;
  case 4: todayName = "Wednesday"; break;
  case 5: todayName = "Thursday"; break;
  case 6: todayName = "Friday"; break;
  case 7: todayName = "Saturday"; break;
  default: todayName = "not a real day";
}
console.log("Today is", todayName); // Output: Today is Saturday

console.log("--- Task 11 ---");
// Task 11: Grade script, use switch to give a grade based on a score.
const quizScore = 42;
const quizTens = (quizScore - quizScore % 10) / 10;
let quizGrade;
switch (quizTens) {
  case 10:
  case 9:
    quizGrade = "A";
    break;
  case 8:
    quizGrade = "B";
    break;
  case 7:
    quizGrade = "C";
    break;
  case 6:
    quizGrade = "D";
    break;
  default: // anything under 60 lands here
    quizGrade = "F";
}
console.log("Quiz grade:", quizGrade); // Output: Quiz grade: F

console.log("--- Task 12 ---");
// Task 12: Leap year script, check a year using several conditions.
const oldYear = 1900; // divisible by 4 and by 100, but not by 400
const oldYearIsLeap = (oldYear % 4 === 0 && oldYear % 100 !== 0) || oldYear % 400 === 0;
if (oldYearIsLeap) {
  console.log(oldYear, "is a leap year");
} else {
  console.log(oldYear, "is not a leap year"); // Output: 1900 is not a leap year
}
