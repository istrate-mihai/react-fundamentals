// src/lessons/02-lists-keys
import { useState, useId } from "react";

function Row({ label }) {
  const [checked, setChecked] = useState(false);

  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
        />
        {label}
      </label>
    </li>
  );
}

export function People({ names, useIndexKeys }) {
  return (
    <ul>
      {names.map((name, i) => (
        <Row key={useIndexKeys ? i : name} label={name} />
      ))}
    </ul>
  );
}
