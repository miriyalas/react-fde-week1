// Day 6 - useReducer with a typed, discriminated-union action type, no JSX.
//
// useState is great for simple values; once "what changes state" gets more
// complex (add / close / filter), a reducer keeps every possible update in
// one typed, testable function instead of scattered setState calls.

import { createElement, useReducer } from "react";
import type { ChangeEvent, FormEvent, ReactElement } from "react";
import { DAY3_SAMPLE_TICKETS, priorityColor, type Priority, type Ticket } from "./day3";

interface BoardState {
  tickets: Ticket[];
  filter: "all" | "open";
}

// A "discriminated union": every action has a `type` field, and TypeScript
// uses it to know EXACTLY which `payload` shape is valid for each one.
// Try passing the wrong payload for a given type - it won't compile.
type Action =
  | { type: "add"; payload: { title: string; priority: Priority } }
  | { type: "close"; payload: { id: number } }
  | { type: "setFilter"; payload: { filter: "all" | "open" } };

function reducer(state: BoardState, action: Action): BoardState {
  switch (action.type) {
    case "add": {
      const newTicket: Ticket = {
        id: state.tickets.length + 1,
        title: action.payload.title,
        priority: action.payload.priority,
        status: "open",
      };
      return { ...state, tickets: [...state.tickets, newTicket] };
    }
    case "close":
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload.id ? { ...t, status: "closed" } : t
        ),
      };
    case "setFilter":
      return { ...state, filter: action.payload.filter };
    default:
      // "never" here means: if a new Action variant is ever added above but
      // not handled here, TypeScript itself will fail to compile this line.
      return assertUnreachable(action);
  }
}

function assertUnreachable(x: never): never {
  throw new Error(`Unhandled action: ${JSON.stringify(x)}`);
}

const initialState: BoardState = { tickets: DAY3_SAMPLE_TICKETS, filter: "all" };

export function Day6Board(): ReactElement {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleAdd(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const form = e.currentTarget;
    const titleInput = form.elements.namedItem("title") as HTMLInputElement;
    const priorityInput = form.elements.namedItem("priority") as HTMLSelectElement;
    if (!titleInput.value.trim()) return;
    dispatch({
      type: "add",
      payload: { title: titleInput.value, priority: priorityInput.value as Priority },
    });
    form.reset();
  }

  function handleFilterChange(e: ChangeEvent<HTMLSelectElement>): void {
    dispatch({ type: "setFilter", payload: { filter: e.target.value as "all" | "open" } });
  }

  const visible =
    state.filter === "open" ? state.tickets.filter((t) => t.status === "open") : state.tickets;

  return createElement(
    "div",
    null,
    createElement(
      "form",
      { onSubmit: handleAdd, style: { display: "flex", gap: 8, marginBottom: 12 } },
      createElement("input", { name: "title", placeholder: "New ticket title" }),
      createElement(
        "select",
        { name: "priority", defaultValue: "medium" },
        createElement("option", { value: "low" }, "low"),
        createElement("option", { value: "medium" }, "medium"),
        createElement("option", { value: "high" }, "high")
      ),
      createElement("button", { type: "submit" }, "Add")
    ),
    createElement(
      "label",
      { style: { display: "block", marginBottom: 10 } },
      "Filter: ",
      createElement(
        "select",
        { value: state.filter, onChange: handleFilterChange },
        createElement("option", { value: "all" }, "all"),
        createElement("option", { value: "open" }, "open")
      )
    ),
    createElement(
      "ul",
      { className: "ticket-list" },
      visible.map((ticket) =>
        createElement(
          "li",
          { key: ticket.id },
          createElement("span", { style: { color: priorityColor(ticket.priority) } }, ticket.title),
          ticket.status === "open"
            ? createElement(
                "button",
                {
                  onClick: () => dispatch({ type: "close", payload: { id: ticket.id } }),
                  style: { marginLeft: 8 },
                },
                "Close"
              )
            : createElement("span", { style: { marginLeft: 8, color: "#6b7280" } }, "(closed)")
        )
      )
    )
  );
}
