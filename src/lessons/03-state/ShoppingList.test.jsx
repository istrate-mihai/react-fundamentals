// src/lessons/03-state/ShoppingList.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ShoppingList from "./ShoppingList";

describe("ShoppingList", () => {
  it("adds trimmed items and clears the input", async () => {
    const user = userEvent.setup();
    render(<ShoppingList />);
    await user.type(screen.getByLabelText("Item"), "  milk ");
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByText("milk")).toBeInTheDocument();
    expect(screen.getByLabelText("Item")).toHaveValue("");
    expect(screen.getByText("Items: 1")).toBeInTheDocument();
  });

  it("it ignores empty input", async () => {
    const user = userEvent.setup();
    render(<ShoppingList />);
    await user.type(screen.getByLabelText("Item"), "   ");
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByText("Items: 0")).toBeInTheDocument();
  });

  it("removes an item", async () => {
    const user = userEvent.setup();
    render(<ShoppingList />);

    for (const name of ["milk", "bread"]) {
      await user.type(screen.getByLabelText("Item"), name);
      await user.click(screen.getByRole("button", { name: "Add" }));
    }

    await user.click(screen.getByRole("button", { name: "Remove milk" }));
    expect(screen.queryByText("milk")).not.toBeInTheDocument();
    expect(screen.getByText("bread")).toBeInTheDocument();
    expect(screen.getByText("Items: 1")).toBeInTheDocument();
  });
});
