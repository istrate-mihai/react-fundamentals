// src/lessons/03-state/Predict.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./Predict";

it("click A once, then B once", async () => {
  const user = userEvent.setup();
  render(<Counter />);
  await user.click(screen.getByRole("button", { name: "A" }));
  expect(screen.getByRole("paragraph").textContent).toBe("1");
  await user.click(screen.getByRole("button", { name: "B" }));
  expect(screen.getByRole("paragraph").textContent).toBe("4");
});
