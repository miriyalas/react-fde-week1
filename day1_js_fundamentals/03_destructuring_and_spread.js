// Day 1 - 03: destructuring and the spread/rest operators.
// React props are destructured in almost every component you'll ever read.

const ticket = { id: 1, title: "Fix login bug", priority: "high", status: "open" };

// Object destructuring - this is what "function MyComponent({ title, priority })"
// is doing under the hood.
const { title, priority } = ticket;
console.log(title, priority);

// Renaming while destructuring.
const { id: ticketId } = ticket;
console.log("ticketId:", ticketId);

// Array destructuring - this is EXACTLY what React's useState returns:
// const [count, setCount] = useState(0);
const pair = ["count-value", "count-setter"];
const [value, setterName] = pair;
console.log(value, setterName);

// Spread - copying/merging objects without mutating the original.
// React state updates always follow this "spread + override" pattern.
const updatedTicket = { ...ticket, status: "closed" };
console.log(ticket); // unchanged
console.log(updatedTicket); // new object, only status changed

// Rest - gathering "everything else" into one variable.
const { id, ...rest } = ticket;
console.log("id:", id, "rest:", rest);

// Spread in arrays - this is how you add an item to a list immutably,
// which is exactly how you'd add a new ticket to React state.
const tickets = [ticket];
const withNewTicket = [...tickets, { id: 2, title: "New bug", priority: "low", status: "open" }];
console.log(withNewTicket.length);
