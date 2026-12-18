// The app shell: a typed tab switcher, zero JSX, tying Day 3 through
// Day 7 into one runnable app (the same "one app over everything" idea
// as the Streamlit app from Week 1's Python track).

import { createElement, useState } from "react";
import type { ReactElement } from "react";
import { Day3TicketList, DAY3_SAMPLE_TICKETS } from "./days/day3";
import { Day4Board } from "./days/day4";
import { TicketsProvider, Day5Board } from "./days/day5";
import { Day6Board } from "./days/day6";
import { Day7Board } from "./days/day7";
import "./App.css";

// A typed tuple list instead of magic strings scattered around - the
// union type below is derived FROM this array, so adding a tab here
// automatically updates every type check against it.
const TABS = [
  { id: "day3", label: "Day 3 — TS basics" },
  { id: "day4", label: "Day 4 — Typed state & events" },
  { id: "day5", label: "Day 5 — Hooks & Context" },
  { id: "day6", label: "Day 6 — Typed reducer" },
  { id: "day7", label: "Day 7 — Mini project" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function renderTab(tab: TabId): ReactElement {
  switch (tab) {
    case "day3":
      return createElement(Day3TicketList, { tickets: DAY3_SAMPLE_TICKETS });
    case "day4":
      return createElement(Day4Board);
    case "day5":
      // Day5Board calls useTickets(), so it must be rendered inside a
      // TicketsProvider - this is exactly the error useTickets() throws
      // if you forget it (try removing this wrapper and reloading).
      return createElement(TicketsProvider, null, createElement(Day5Board));
    case "day6":
      return createElement(Day6Board);
    case "day7":
      return createElement(Day7Board);
  }
}

export function App(): ReactElement {
  const [active, setActive] = useState<TabId>("day3");

  return createElement(
    "div",
    { className: "app" },
    createElement("h1", null, "React + TypeScript — Week 1 (Day 3-7)"),
    createElement("p", { className: "subtitle" }, "No JSX anywhere — every element below is React.createElement."),
    createElement(
      "div",
      { className: "tabs" },
      TABS.map((tab) =>
        createElement(
          "button",
          {
            key: tab.id,
            className: tab.id === active ? "tab active" : "tab",
            onClick: () => setActive(tab.id),
          },
          tab.label
        )
      )
    ),
    createElement("div", { className: "tab-panel" }, renderTab(active))
  );
}
