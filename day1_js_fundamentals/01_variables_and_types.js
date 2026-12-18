// Day 1 - 01: variables, types, template literals.
// Everything React is built on is "just JavaScript" - these are the pieces
// you'll see in almost every component you write.

// let / const - almost never "var" in modern JS (or React code).
let count = 0;
count = count + 1;

const appName = "Ticket Board"; // const = cannot be reassigned
console.log(`App: ${appName}, count: ${count}`); // template literal

// Core types you'll meet constantly in React props/state.
const aString = "hello";
const aNumber = 42;
const aBoolean = true;
const anArray = [1, 2, 3];
const anObject = { id: 1, title: "Fix login bug", priority: "high" };
const nothingYet = null;
const notSetYet = undefined;

for (const value of [aString, aNumber, aBoolean, anArray, anObject, nothingYet, notSetYet]) {
  console.log(typeof value, "->", JSON.stringify(value));
}
