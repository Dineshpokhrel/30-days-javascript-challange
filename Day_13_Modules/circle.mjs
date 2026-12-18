// circle.mjs
// Task 5: a module with several constants and functions, to import all at once.
export const PI = 3.14159;
export const UNIT = "cm";

export function area(radius) {
  return PI * radius * radius;
}

export function circumference(radius) {
  return 2 * PI * radius;
}
