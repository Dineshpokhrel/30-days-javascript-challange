# Day 14: Classes

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Write a class and make objects from it with `new`
- Build one class on top of another with `extends` and `super`
- Use static members, getters, setters and private `#` fields

## Lesson

### A class is a blueprint

A class describes what every object of one kind looks like. `constructor` runs once for each new object, and `this` is the object being made. Methods are functions that every object of that class shares.
```js
class Dog {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  bark() {
    return `${this.name} says woof!`;
  }
}

const rex = new Dog("Rex", 3);
console.log(rex.bark()); // Output: Rex says woof!
console.log(rex.age);    // Output: 3
```

### Inheritance with extends

`extends` makes a child class that gets everything from its parent. In the child's constructor, `super(...)` runs the parent's constructor. A child method with the same name replaces the parent's, and `super.method()` still calls the parent's version.
```js
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return `${this.name} makes a sound`;
  }
}

class Cat extends Animal {
  constructor(name, color) {
    super(name); // Animal's constructor sets this.name
    this.color = color;
  }
  speak() {
    return `${super.speak()}: meow!`;
  }
}

const tom = new Cat("Tom", "grey");
console.log(tom.speak()); // Output: Tom makes a sound: meow!
console.log(tom.color);   // Output: grey
```

### Static members

`static` puts a property or method on the class itself instead of on each object. Use it for things that belong to the whole kind, like a counter.
```js
class Pizza {
  static count = 0; // one counter, shared by every pizza
  constructor(topping) {
    this.topping = topping;
    Pizza.count++;
  }
  static menu() {
    return "We have cheese and veggie";
  }
}

new Pizza("cheese");
new Pizza("veggie");
console.log(Pizza.count);  // Output: 2
console.log(Pizza.menu()); // Output: We have cheese and veggie
```

### Getters and setters

`get` makes a method you read like a property, with no `()`. `set` runs when you assign to that name, so you can work out the real values behind it.
```js
class Thermometer {
  constructor(celsius) {
    this.celsius = celsius;
  }
  get fahrenheit() {
    return this.celsius * 9 / 5 + 32;
  }
  set fahrenheit(value) {
    this.celsius = (value - 32) * 5 / 9;
  }
}

const kitchen = new Thermometer(25);
console.log(kitchen.fahrenheit); // Output: 77
kitchen.fahrenheit = 212;        // runs the setter
console.log(kitchen.celsius);    // Output: 100
```

### Private fields

A field whose name starts with `#` can only be used by code inside the class. The outside world has to go through the methods you give it.
```js
class PiggyBank {
  #coins = 0;
  addCoins(amount) {
    this.#coins += amount;
  }
  get total() {
    return this.#coins;
  }
}

const piggy = new PiggyBank();
piggy.addCoins(5);
console.log(piggy.total); // Output: 5
```

## Watch out

- **Forgetting `new`.** A class can't be called like a normal function.
  ```js
  class Dog {}
  const rex = Dog(); // TypeError: Class constructor Dog cannot be invoked without 'new'
  ```
- **Using `this` before `super()`** in a child's constructor. Call `super()` first.
  ```js
  class Animal {}
  class Cat extends Animal {
    constructor(color) {
      this.color = color; // ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
      super();
    }
  }
  new Cat("grey");
  ```
- **Reaching for a `#` field from outside.** Node refuses to run the file at all.
  ```js
  class PiggyBank {
    #coins = 5;
  }
  const piggy = new PiggyBank();
  // console.log(piggy.#coins); // SyntaxError: Private field '#coins' must be declared in an enclosing class
  ```

## Tasks

1. Define a class `Person` with the properties `name` and `age`, and a method that returns a greeting message. Create an instance of the class and log the greeting.
2. Add a method to `Person` that updates the `age` property and logs the updated age.
3. Define a class `Student` that extends `Person`. Add a property `studentId` and a method that returns the student ID. Create a `Student` and log the student ID.
4. Override the greeting method in `Student` so the message includes the student ID. Log the new greeting.
5. Add a static method to `Person` that returns a generic greeting message. Call it without creating an instance, and log the message.
6. Add a static property to `Student` that counts how many students have been created. Increase it in the constructor, and log the total.
7. Add a getter to `Person` that returns the full name (give it `firstName` and `lastName` properties). Create an instance and log the full name using the getter.
8. Add a setter to `Person` that updates `firstName` and `lastName`. Change the name with the setter and log the new full name.
9. *(Optional)* Define a class `Account` with a private `balance` field and methods to deposit and withdraw money, so the balance can only change through those methods.
10. *(Optional)* Create an `Account` and test deposit and withdraw, logging the balance after each one.
11. **Basic class script:** define a class with properties and methods, create a few instances, and log messages.
12. **Class inheritance script:** define a class that extends another, override a method, and log the results.
13. **Static methods and properties script:** show static methods and properties in a class.
14. **Getters and setters script:** use a getter and a setter in a class.
15. **Private fields script** *(optional)*: define a class with private fields and methods that change them.

Answers: [solution.js](solution.js)

## Quiz

1. What does `super(name)` do inside a child class's constructor?
2. You wrote `static menu()` in `Pizza`. Do you call it as `Pizza.menu()` or `myPizza.menu()`?
3. Why is it `kitchen.fahrenheit` and not `kitchen.fahrenheit()`?

<details><summary>Answers</summary>

1. It runs the parent class's constructor, so the parent can set up its part of the object. It has to come before any use of `this`.
2. `Pizza.menu()`. Static methods live on the class, so `myPizza.menu` is `undefined`.
3. `fahrenheit` is a getter. Getters are read like properties, and JavaScript calls the function for you.

</details>

## Next

[Day 15: Closures](../Day_15_Closures/)
