// Day 5 - custom hooks and the Context API, fully typed, no JSX.

import { createContext, createElement, useContext, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { DAY3_SAMPLE_TICKETS, priorityColor, type Ticket } from "./day3";

// --- A generic custom hook -------------------------------------------------
// <T> makes this hook reusable for ANY type, not just booleans - this is
// what "generics" are for: write the logic once, let TypeScript fill in
// the specific type at each call site.
export function useToggle<T>(onValue: T, offValue: T, initial: T): [T, () => void] {
  const [value, setValue] = useState<T>(initial);
  function toggle(): void {
    setValue((prev) => (prev === onValue ? offValue : onValue));
  }
  return [value, toggle];
}

// --- Typed Context ----------------------------------------------------------
// Context lets deeply nested components read shared state without
// threading props down through every level by hand ("prop drilling").

interface TicketsContextValue {
  tickets: Ticket[];
  closeTicket: (id: number) => void;
}

// Start as `undefined` so we can detect "used outside its Provider" below -
// a well-known, safe pattern for typed React context.
const TicketsContext = createContext<TicketsContextValue | undefined>(undefined);

interface TicketsProviderProps {
  children: ReactNode;
}

export function TicketsProvider({ children }: TicketsProviderProps): ReactElement {
  const [tickets, setTickets] = useState<Ticket[]>(DAY3_SAMPLE_TICKETS);

  function closeTicket(id: number): void {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: "closed" } : t)));
  }

  const value: TicketsContextValue = { tickets, closeTicket };
  return createElement(TicketsContext.Provider, { value }, children);
}

// A custom hook wrapping useContext: callers just call useTickets() and get
// a fully-typed value back, with a clear error if they forgot the Provider.
export function useTickets(): TicketsContextValue {
  const ctx = useContext(TicketsContext);
  if (ctx === undefined) {
    throw new Error("useTickets() must be called inside a <TicketsProvider>");
  }
  return ctx;
}

// --- A component that consumes the context ---------------------------------
export function Day5Board(): ReactElement {
  const { tickets, closeTicket } = useTickets();
  // useToggle<"all" | "open"> - the hook from above, specialised to this
  // exact pair of values. TypeScript enforces nothing else can ever be set.
  const [filterMode, toggleFilter] = useToggle<"all" | "open">("open", "all", "all");

  const visibleTickets = filterMode === "open" ? tickets.filter((t) => t.status === "open") : tickets;
  const buttonLabel = filterMode === "all" ? "Show open only" : "Show all";

  return createElement(
    "div",
    null,
    createElement("button", { onClick: toggleFilter, style: { marginBottom: 10 } }, buttonLabel),
    createElement(
      "ul",
      { className: "ticket-list" },
      visibleTickets.map((ticket) =>
        createElement(
          "li",
          { key: ticket.id },
          createElement("span", { style: { color: priorityColor(ticket.priority) } }, ticket.title),
          ticket.status === "open"
            ? createElement(
                "button",
                { onClick: () => closeTicket(ticket.id), style: { marginLeft: 8 } },
                "Close"
              )
            : createElement("span", { style: { marginLeft: 8, color: "#6b7280" } }, "(closed)")
        )
      )
    )
  );
}
