// Day 4 - typed state (useState) and typed DOM events, no JSX.

import { createElement, useState } from "react";
import type { ChangeEvent, FormEvent, ReactElement } from "react";
import { Day3TicketList, DAY3_SAMPLE_TICKETS, type Ticket, type Priority } from "./day3";

// useState<Ticket[]> - the generic tells TypeScript exactly what shape of
// data this state holds, so every setTickets(...) call is checked against it.
export function Day4Board(): ReactElement {
  const [tickets, setTickets] = useState<Ticket[]>(DAY3_SAMPLE_TICKETS);
  const [title, setTitle] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("medium");

  // Typed event handlers - this is the TS equivalent of Day 2's plain
  // "(e) => setNewTitle(e.target.value)". Here TypeScript KNOWS e.target
  // is an <input>, so e.target.value is guaranteed to be a string.
  function handleTitleChange(e: ChangeEvent<HTMLInputElement>): void {
    setTitle(e.target.value);
  }

  function handlePriorityChange(e: ChangeEvent<HTMLSelectElement>): void {
    // e.target.value is just "string" to the DOM, so we narrow it to our
    // Priority union before storing it in typed state.
    setPriority(e.target.value as Priority);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    if (!title.trim()) return;
    const next: Ticket = {
      id: tickets.length + 1,
      title,
      priority,
      status: "open",
    };
    setTickets((prev) => [...prev, next]);
    setTitle("");
    setPriority("medium");
  }

  return createElement(
    "div",
    null,
    createElement(
      "form",
      { onSubmit: handleSubmit, style: { display: "flex", gap: 8, marginBottom: 12 } },
      createElement("input", {
        value: title,
        onChange: handleTitleChange,
        placeholder: "New ticket title",
      }),
      createElement(
        "select",
        { value: priority, onChange: handlePriorityChange },
        createElement("option", { value: "low" }, "low"),
        createElement("option", { value: "medium" }, "medium"),
        createElement("option", { value: "high" }, "high")
      ),
      createElement("button", { type: "submit" }, "Add ticket")
    ),
    createElement(Day3TicketList, { tickets })
  );
}
