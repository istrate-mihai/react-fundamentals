// src/lessons/02-list-keys/predict.keys.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { People } from "./Predict";

async function tickAnaThenAddZoe(useIndexKeys) {
  const user = userEvent.setup();
  const { rerender } = render(
    <People names={["Ana", "Bob"]} useIndexKeys={useIndexKeys} />,
  );
  await user.click(screen.getByLabelText("Ana"));
  rerender(
    <People names={["Zoe", "Ana", "Bob"]} useIndexKeys={useIndexKeys} />,
  );
  return screen.getAllByRole("checkbox").find((box) => box.checked)
    .parentElement.textContent;
}

it("with index keys, which name is ticked after Zoe is added at the start?", async () => {
  expect(await tickAnaThenAddZoe(true)).toBe("Zoe");
});

it("with name keys?", async () => {
  expect(await tickAnaThenAddZoe(false)).toBe("Ana");
});
