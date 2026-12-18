// Day 1 - 04: array methods used constantly when rendering lists in React.

const tickets = [
  { id: 1, title: "Fix login bug", priority: "high", status: "open" },
  { id: 2, title: "Typo on homepage", priority: "low", status: "closed" },
  { id: 3, title: "Server crash", priority: "high", status: "open" },
  { id: 4, title: "Slow dashboard", priority: "medium", status: "open" },
];

// map - transform every item (this is how a list of tickets becomes a
// list of <TicketCard> components in React).
const titles = tickets.map((t) => t.title);
console.log("titles:", titles);

// filter - keep only items matching a condition (this is how a "show only
// open tickets" toggle works).
const openTickets = tickets.filter((t) => t.status === "open");
console.log("open count:", openTickets.length);

// find - get the first match (e.g. "find the ticket the user clicked").
const found = tickets.find((t) => t.id === 3);
console.log("found:", found);

// some / every - quick yes/no checks.
console.log("any high priority open?", tickets.some((t) => t.priority === "high" && t.status === "open"));
console.log("all open?", tickets.every((t) => t.status === "open"));

// reduce - combine everything into one value (e.g. counting by priority,
// the same idea as a dashboard summary card).
const countByPriority = tickets.reduce((acc, t) => {
  acc[t.priority] = (acc[t.priority] || 0) + 1;
  return acc;
}, {});
console.log("count by priority:", countByPriority);

// chaining - this combination (filter then map) is probably the single
// most common pattern you'll write in a React list component.
const openTitles = tickets.filter((t) => t.status === "open").map((t) => t.title);
console.log("open titles:", openTitles);
