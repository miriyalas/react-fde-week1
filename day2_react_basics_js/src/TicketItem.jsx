// Day 2 - a "presentational" component: it receives data via PROPS and
// just renders it. It owns no state of its own.
//
// props are plain JavaScript objects - "function TicketItem({ ticket, onClose })"
// is just destructuring, exactly like Day 1's destructuring lesson.

function priorityColor(priority) {
  // Conditional logic in JS, used to pick what to render - this is how
  // most "conditional styling" works in React, no special syntax needed.
  if (priority === "high") return "#b91c1c";
  if (priority === "medium") return "#b45309";
  return "#065f46";
}

export default function TicketItem({ ticket, onClose }) {
  return (
    <li className="ticket-item">
      <div>
        <strong>{ticket.title}</strong>
        <span className="priority" style={{ color: priorityColor(ticket.priority) }}>
          {" "}
          · {ticket.priority}
        </span>
      </div>

      {/* Conditional rendering: "&&" only renders the right side if the
          left side is true. This is the single most common pattern for
          "only show this if ..." in React. */}
      {ticket.status === "closed" && <span className="closed-badge">closed</span>}

      {ticket.status === "open" && (
        // Event handling: onClick takes a function. We pass an arrow
        // function so we can include the ticket's own id in the call.
        <button onClick={() => onClose(ticket.id)}>Mark closed</button>
      )}
    </li>
  );
}
