// person.mjs
// Task 2: a module that exports an object with properties and methods.
const person = {
  name: "Asha",
  age: 25,
  greet() {
    return `Hi, I'm ${this.name} and I'm ${this.age}`;
  },
  haveBirthday() {
    this.age += 1;
    return `Happy birthday! ${this.name} is now ${this.age}`;
  },
};

export default person;
