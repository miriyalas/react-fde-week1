// Day 2 - React basics in plain JavaScript (JSX included - that's normal
// for a JS React project; the "no JSX" rule starts on Day 3's TypeScript
// track, not here).
//
// Covers: components, props, useState, event handling, conditional
// rendering, and rendering a list with .map().

import { useState } from "react";
import TicketItem from "./TicketItem.jsx";
import "./App.css";

const STARTING_TICKETS = [
  { id: 1, title: "Fix login bug", priority: "high", status: "open" },
  { id: 2, title: "Typo on homepage", priority: "low", status: "open" },
  { id: 3, title: "Server crash", priority: "high", status: "closed" },
];

export default function App() {
  // useState returns a [value, setterFunction] pair - this is exactly the
  // array-destructuring pattern from Day 1, lesson 03.
  const [tickets, setTickets] = useState(STARTING_TICKETS);
  const [newTitle, setNewTitle] = useState("");
  const [showClosed, setShowClosed] = useState(true);

  // Never mutate state directly (no "tickets[i].status = ..."). Always
  // build a NEW array/object - same spread pattern as Day 1, lesson 03.
  function handleClose(id) {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "closed" } : t))
    );
  }

  function handleAddTicket(event) {
    event.preventDefault(); // stop the browser's default page-reload-on-submit
    if (!newTitle.trim()) return;
    setTickets((prev) => [
      ...prev,
      { id: prev.length + 1, title: newTitle, priority: "medium", status: "open" },
    ]);
    setNewTitle("");
  }

  // Derived data: just plain array methods from Day 1, lesson 04 -
  // nothing React-specific about filter()/map() themselves.
  const visibleTickets = showClosed ? tickets : tickets.filter((t) => t.status === "open");
  const openCount = tickets.filter((t) => t.status === "open").length;

  return (
    <div className="app">
      <h1>Ticket Board (Day 2 - React in JS)</h1>
      <p>{openCount} open / {tickets.length} total</p>

      <label className="toggle">
        <input
          type="checkbox"
          checked={showClosed}
          onChange={(e) => setShowClosed(e.target.checked)}
        />
        Show closed tickets
      </label>

      <form onSubmit={handleAddTicket} className="add-form">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New ticket title"
        />
        <button type="submit">Add ticket</button>
      </form>

      {/* Rendering a list: .map() turns data into JSX elements. React
          needs a unique "key" prop on each item to track them efficiently -
          forgetting this is the single most common React warning. */}
      <ul className="ticket-list">
        {visibleTickets.map((ticket) => (
          <TicketItem key={ticket.id} ticket={ticket} onClose={handleClose} />
        ))}
      </ul>
    </div>
  );
}
