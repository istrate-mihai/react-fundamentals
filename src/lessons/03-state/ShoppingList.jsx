// src/lessons/03-state/ShoppingList.jsx
import { useState } from "react";

export default function ShoppingList() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  const add = () => {
    const cleanedInput = text.trim();

    if (cleanedInput === "") return;

    setItems((prevItems) => [
      ...prevItems,
      { id: crypto.randomUUID(), name: cleanedInput },
    ]);

    setText("");
  };

  const handleRemove = (itemId) => {
    setItems((prevItems) => [
      ...prevItems.filter((item) => item.id !== itemId),
    ]);
  };

  return (
    <div>
      <label>
        Item
        <input
          type="text"
          name="Item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>

      <button type="button" onClick={add}>
        Add
      </button>

      <p>Items: {items.length}</p>

      {items.length > 0 ? (
        items.map((item) => (
          <li key={item.id}>
            <span>{item.name}</span>
            <button type="button" onClick={() => handleRemove(item.id)}>
              Remove {item.name}
            </button>
          </li>
        ))
      ) : (
        <p>No items in the list</p>
      )}
    </div>
  );
}
