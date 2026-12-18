// utilities.mjs
// Task 3: a module with several named exports.
export function multiply(first, second) {
  return first * second;
}

export function divide(first, second) {
  if (second === 0) {
    throw new Error("Can't divide by zero"); // the file that imports this decides what to do about it
  }
  return first / second;
}

export function average(...numbers) {
  const total = numbers.reduce((sum, number) => sum + number, 0);
  return total / numbers.length;
}
