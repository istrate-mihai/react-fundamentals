// src/02-list-keys/TodoList.jsx
export default function TodoList({ items = [], showDone = true }) {
  const allItems = items.map((item) => (
    <li key={item.id} className={item.done ? "done" : "not-done"}>
      {item.title}
    </li>
  ));
  const toDoItems = items
    .filter((item) => !item.done)
    .map((item) => (
      <li key={item.id} className="not-done">
        {item.title}
      </li>
    ));
  const renderedItems = showDone ? allItems : toDoItems;

  return (
    <div>
      {Array.isArray(renderedItems) && renderedItems.length > 0 ? (
        <ul>{renderedItems}</ul>
      ) : (
        "Nothing to do"
      )}
    </div>
  );
}
