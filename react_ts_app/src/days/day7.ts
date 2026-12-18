// Day 7 - mini project: a typed "Ticket Board", combining everything from
// Day 3-6 into one app. Still zero JSX - every element below is
// React.createElement, same as every other day this week.
//
// Reuses: Ticket/Priority types + priorityColor (Day 3), typed events
// (Day 4), TicketsProvider/useTickets custom context hook (Day 5), and a
// discriminated-union-shaped update function in the same spirit as Day 6's
// reducer.

import { createElement, useMemo, useState } from "react";
import type { ChangeEvent, ReactElement } from "react";
import { priorityColor, type Priority, type Ticket } from "./day3";
import { TicketsProvider, useTickets } from "./day5";

// A small typed helper - Record<Priority, number> guarantees every
// priority has a count, there's no way to forget one or typo a key.
function countByPriority(tickets: Ticket[]): Record<Priority, number> {
  const counts: Record<Priority, number> = { low: 0, medium: 0, high: 0 };
  for (const t of tickets) {
    if (t.status === "open") counts[t.priority] += 1;
  }
  return counts;
}

function StatsRow({ tickets }: { tickets: Ticket[] }): ReactElement {
  // useMemo avoids recomputing the counts on every render unless the
  // ticket list actually changed - a typed performance optimisation.
  const counts = useMemo(() => countByPriority(tickets), [tickets]);

  return createElement(
    "div",
    { style: { display: "flex", gap: 16, marginBottom: 14 } },
    (Object.keys(counts) as Priority[]).map((priority) =>
      createElement(
        "span",
        { key: priority, style: { color: priorityColor(priority) } },
        `${priority}: ${counts[priority]}`
      )
    )
  );
}

function TicketBoardInner(): ReactElement {
  const { tickets, closeTicket } = useTickets();
  const [search, setSearch] = useState<string>("");

  function handleSearchChange(e: ChangeEvent<HTMLInputElement>): void {
    setSearch(e.target.value);
  }

  // Derived state via useMemo - again, plain array methods from Day 1,
  // now operating on fully-typed data.
  const filtered = useMemo(
    () => tickets.filter((t) => t.title.toLowerCase().includes(search.toLowerCase())),
    [tickets, search]
  );

  return createElement(
    "div",
    null,
    createElement("h2", null, "Ticket Board"),
    createElement(StatsRow, { tickets }),
    createElement("input", {
      value: search,
      onChange: handleSearchChange,
      placeholder: "Search tickets...",
      style: { marginBottom: 12, padding: 6, width: "100%" },
    }),
    createElement(
      "ul",
      { className: "ticket-list" },
      filtered.map((ticket) =>
        createElement(
          "li",
          { key: ticket.id, style: { display: "flex", justifyContent: "space-between" } },
          createElement(
            "span",
            null,
            createElement("strong", null, ticket.title),
            createElement(
              "span",
              { style: { color: priorityColor(ticket.priority), marginLeft: 8 } },
              ticket.priority
            )
          ),
          ticket.status === "open"
            ? createElement("button", { onClick: () => closeTicket(ticket.id) }, "Close")
            : createElement("span", { style: { color: "#6b7280" } }, "closed")
        )
      )
    ),
    filtered.length === 0 ? createElement("p", null, "No tickets match your search.") : null
  );
}

// The exported component wraps the inner board in its own Provider, so
// Day 7's demo works standalone no matter which tab is selected in App.ts.
export function Day7Board(): ReactElement {
  return createElement(TicketsProvider, null, createElement(TicketBoardInner));
}
