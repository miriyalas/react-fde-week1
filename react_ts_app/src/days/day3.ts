// Day 3 - TypeScript basics for React, with NO JSX anywhere.
//
// Every component below is built with React.createElement(type, props, ...children)
// instead of the usual <Tag>...</Tag> syntax. JSX is only ever a thin layer
// that COMPILES DOWN to createElement calls - this is what it looks like
// with that layer removed, so you can see exactly what React is doing.

import { createElement } from "react";

// --- TypeScript basics ---------------------------------------------------

// A "type" is just a name for a shape of data. This is the TS version of
// the plain ticket objects from Day 1/Day 2, now with guarantees attached.
export type Priority = "low" | "medium" | "high"; // a "union" of exact strings

export interface Ticket {
  id: number;
  title: string;
  priority: Priority;
  status: "open" | "closed";
}

// A typed function: TypeScript checks every call site passes a real
// Priority, and the return type is guaranteed to be a string.
export function priorityColor(priority: Priority): string {
  const colors: Record<Priority, string> = {
    high: "#b91c1c",
    medium: "#b45309",
    low: "#065f46",
  };
  return colors[priority];
}

// --- A typed component, built without JSX --------------------------------

// This "Props" interface is the contract: anyone rendering <TicketBadge>
// (conceptually - we're not writing that syntax) MUST pass a `ticket` that
// matches the Ticket shape above, or TypeScript refuses to compile.
interface TicketBadgeProps {
  ticket: Ticket;
}

// React.FC<Props> types a function as "a React component taking these props".
export const TicketBadge: React.FC<TicketBadgeProps> = ({ ticket }) => {
  // createElement("tag", props, ...children) - no angle brackets anywhere.
  return createElement(
    "li",
    { className: "ticket-badge" },
    createElement("strong", null, ticket.title),
    createElement(
      "span",
      { style: { color: priorityColor(ticket.priority), marginLeft: 8 } },
      ticket.priority
    )
  );
};

// A small typed list component, reusing TicketBadge - this is the TS/no-JSX
// equivalent of Day 2's .map() + <TicketItem key=.../> pattern.
interface TicketListProps {
  tickets: Ticket[];
}

export const Day3TicketList: React.FC<TicketListProps> = ({ tickets }) => {
  return createElement(
    "ul",
    { className: "ticket-list" },
    tickets.map((ticket) => createElement(TicketBadge, { key: ticket.id, ticket }))
  );
};

export const DAY3_SAMPLE_TICKETS: Ticket[] = [
  { id: 1, title: "Fix login bug", priority: "high", status: "open" },
  { id: 2, title: "Typo on homepage", priority: "low", status: "open" },
  { id: 3, title: "Server crash", priority: "high", status: "closed" },
];
