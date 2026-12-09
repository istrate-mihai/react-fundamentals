// src/lessons/03-state/Predict.jsx
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  function addThreeWithUpdater() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return (
    <div>
      <p>{count}</p>
      <button onClick={addThree}>A</button>
      <button onClick={addThreeWithUpdater}>B</button>
    </div>
  );
}
