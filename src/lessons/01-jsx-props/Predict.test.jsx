// src/lessons/01-jsx-props/predict.test.jsx
import { render } from "@testing-library/react";
import { Inbox } from "./Predict";

it("count = 0", () => {
  const { container } = render(<Inbox count={0} />);
  expect(container.textContent).toBe("0 empty");
});

it("count = 3", () => {
  const { container } = render(<Inbox count={3} />);
  expect(container.textContent).toBe("You have 3 messages new");
});
