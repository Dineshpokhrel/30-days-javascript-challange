// Day 14: Classes

// Tasks 1, 2, 5, 7 and 8 all add to this one Person class.
// A class can't be split up, so it's all here, and the tasks below use it.
class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  // Task 1: a greeting
  greet() {
    return `Hi, I'm ${this.firstName} and I'm ${this.age} years old.`;
  }

  // Task 2: change the age and show it
  updateAge(newAge) {
    this.age = newAge;
    console.log(`${this.firstName} is now ${this.age}`);
  }

  // Task 5: belongs to the class, so no person is needed to call it
  static genericGreeting() {
    return "Hello there, whoever you are!";
  }

  // Task 7: read it like a property, no ()
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  // Task 8: runs when you write person.fullName = "..."
  set fullName(name) {
    // split(" ") cuts the text at the space into an array: ["Asha", "Rai"]
    const [firstName, lastName] = name.split(" ");
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

// Tasks 3, 4 and 6 are all about Student
class Student extends Person {
  static count = 0; // Task 6: one counter for the whole class

  constructor(firstName, lastName, age, studentId) {
    super(firstName, lastName, age); // let Person set up the name and age first
    this.studentId = studentId;
    Student.count++;
  }

  // Task 3
  getStudentId() {
    return this.studentId;
  }

  // Task 4: same name as Person's greet, so this one wins for students
  greet() {
    return `${super.greet()} My student ID is ${this.studentId}.`;
  }
}

console.log("--- Task 1 ---");
const asha = new Person("Asha", "Sharma", 25);
console.log(asha.greet()); // Output: Hi, I'm Asha and I'm 25 years old.

console.log("--- Task 2 ---");
asha.updateAge(26); // Output: Asha is now 26

console.log("--- Task 3 ---");
const ravi = new Student("Ravi", "Kumar", 19, "S101");
console.log(ravi.getStudentId()); // Output: S101

console.log("--- Task 4 ---");
console.log(ravi.greet()); // Output: Hi, I'm Ravi and I'm 19 years old. My student ID is S101.

console.log("--- Task 5 ---");
console.log(Person.genericGreeting()); // Output: Hello there, whoever you are!

console.log("--- Task 6 ---");
const meera = new Student("Meera", "Joshi", 20, "S102");
console.log(`Students so far: ${Student.count}`); // Output: Students so far: 2

console.log("--- Task 7 ---");
console.log(asha.fullName); // Output: Asha Sharma

console.log("--- Task 8 ---");
asha.fullName = "Asha Rai"; // the setter splits this into first and last name
console.log(asha.fullName);  // Output: Asha Rai
console.log(asha.lastName);  // Output: Rai

console.log("--- Task 9 ---");
class Account {
  #balance = 0; // private: only the methods below can touch it

  deposit(amount) {
    this.#balance += amount;
    console.log(`Deposited ${amount}, balance is ${this.#balance}`);
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      console.log(`Can't take out ${amount}, balance is only ${this.#balance}`);
      return; // stop here so the balance never goes below zero
    }
    this.#balance -= amount;
    console.log(`Withdrew ${amount}, balance is ${this.#balance}`);
  }

  get balance() {
    return this.#balance; // others can read it, but there's no setter to change it
  }
}
console.log("Account class is ready, Task 10 tries it out"); // Output: Account class is ready, Task 10 tries it out

console.log("--- Task 10 ---");
const savings = new Account();
savings.deposit(500); // Output: Deposited 500, balance is 500
savings.withdraw(200); // Output: Withdrew 200, balance is 300
savings.withdraw(1000); // Output: Can't take out 1000, balance is only 300
savings.balance = 9999; // no setter, so this quietly does nothing
console.log(savings.balance); // Output: 300

console.log("--- Task 11 ---");
class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
  }

  describe() {
    return `${this.title} by ${this.author}, ${this.pages} pages`;
  }

  isLong() {
    return this.pages > 300;
  }
}

const novel = new Book("The Long Road", "Meera Joshi", 420);
const comic = new Book("Space Cats", "Ravi Kumar", 48);
console.log(novel.describe()); // Output: The Long Road by Meera Joshi, 420 pages
console.log(comic.describe()); // Output: Space Cats by Ravi Kumar, 48 pages
console.log(novel.isLong());   // Output: true
console.log(comic.isLong());   // Output: false

console.log("--- Task 12 ---");
class Vehicle {
  constructor(name, wheels) {
    this.name = name;
    this.wheels = wheels;
  }

  describe() {
    return `${this.name} has ${this.wheels} wheels`;
  }
}

class Bike extends Vehicle {
  constructor(name, hasBell) {
    super(name, 2); // every bike has 2 wheels, so we fill that in for Vehicle
    this.hasBell = hasBell;
  }

  describe() {
    const bell = this.hasBell ? "a bell" : "no bell";
    return `${super.describe()} and ${bell}`;
  }
}

const bus = new Vehicle("The school bus", 6);
const bike = new Bike("Asha's bike", true);
console.log(bus.describe());  // Output: The school bus has 6 wheels
console.log(bike.describe()); // Output: Asha's bike has 2 wheels and a bell

console.log("--- Task 13 ---");
class Ticket {
  static sold = 0;

  constructor(movie) {
    Ticket.sold++;
    this.movie = movie;
    this.seat = Ticket.sold; // each new ticket gets the next seat number
  }

  static report() {
    return `${Ticket.sold} tickets sold`;
  }
}

const first = new Ticket("Space Cats");
const second = new Ticket("Space Cats");
console.log(second.seat);      // Output: 2
console.log(Ticket.report());  // Output: 2 tickets sold
console.log(first.report);     // Output: undefined

console.log("--- Task 14 ---");
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.width * this.height;
  }

  // set both sides at once, which turns it into a square
  set side(length) {
    this.width = length;
    this.height = length;
  }
}

const garden = new Rectangle(4, 5);
console.log(garden.area); // Output: 20
garden.side = 6;
console.log(garden.area); // Output: 36

console.log("--- Task 15 ---");
class Playlist {
  #songs = [];

  add(song) {
    this.#songs.push(song);
  }

  removeLast() {
    this.#songs.pop();
  }

  get size() {
    return this.#songs.length;
  }

  show() {
    return this.#songs.join(", ");
  }
}

const roadTrip = new Playlist();
roadTrip.add("Sunny Day");
roadTrip.add("Open Road");
roadTrip.add("Oops, Wrong Song");
roadTrip.removeLast();
console.log(roadTrip.show()); // Output: Sunny Day, Open Road
console.log(roadTrip.size);   // Output: 2
