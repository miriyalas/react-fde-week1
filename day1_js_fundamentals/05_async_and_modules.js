// Day 1 - 05: promises, async/await, and ES modules.
// React apps fetch data constantly (e.g. loading tickets from an API) -
// this is the exact pattern used inside useEffect in Day 2 onward.

// A promise represents "a value that will arrive later".
function fakeFetchTickets() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Fix login bug" },
        { id: 2, title: "Typo on homepage" },
      ]);
    }, 300);
  });
}

// .then() style
fakeFetchTickets().then((tickets) => {
  console.log(".then() style:", tickets);
});

// async/await style - almost always preferred in modern React code,
// including inside useEffect callbacks.
async function loadTickets() {
  console.log("loading...");
  const tickets = await fakeFetchTickets();
  console.log("async/await style:", tickets);
  return tickets;
}

loadTickets().then(() => {
  console.log("done loading");
});

// --- ES Modules ---
// This file runs standalone with Node, but React projects use "import"
// and "export" between files, for example:
//
//   // ticket-utils.js
//   export function formatTicket(t) { return `#${t.id}: ${t.title}`; }
//
//   // App.js
//   import { formatTicket } from "./ticket-utils.js";
//
// You'll see real import/export statements starting in day2_react_basics_js/,
// once a build tool (Vite) is involved to handle them.
