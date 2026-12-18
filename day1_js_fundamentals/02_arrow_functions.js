// Day 1 - 02: arrow functions.
// React event handlers and callbacks are almost always arrow functions.

function addOldStyle(a, b) {
  return a + b;
}

const add = (a, b) => a + b; // implicit return, no curly braces needed

const greet = (name) => {
  // with a body, you need explicit "return"
  const message = `Hello, ${name}!`;
  return message;
};

// This is EXACTLY the shape of a React event handler:
const onButtonClick = () => {
  console.log("button was clicked");
};

console.log(addOldStyle(2, 3));
console.log(add(2, 3));
console.log(greet("Sandeep"));
onButtonClick();

// Arrow functions inside array methods (you'll use this constantly for
// rendering lists of components from arrays of data):
const tickets = [
  { id: 1, title: "Fix login bug", priority: "high" },
  { id: 2, title: "Typo on homepage", priority: "low" },
];
const titles = tickets.map((t) => t.title);
console.log(titles);
