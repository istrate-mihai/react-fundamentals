// src/lessons/02-list-keys/TodoList.test.jsx
import { render, screen } from "@testing-library/react";
import TodoList from "./TodoList";

const items = [
  { id: 1, title: "Write tests", done: true },
  { id: 2, title: "Review PR", done: false },
  { id: 3, title: "Update README", done: false },
];

describe("TodoList", () => {
  it("renders every item and marks the done ones", () => {
    render(<TodoList items={items} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Write tests")).toHaveClass("done");
    expect(screen.getByText("Review PR")).not.toHaveClass("done");
  });
  it("hides done items when showDone is false", () => {
    render(<TodoList items={items} showDone={false} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByText("Write tests")).not.toBeInTheDocument();
  });
  it("shows an empty message", () => {
    render(
      <TodoList items={[{ id: 1, title: "x", done: true }]} showDone={false} />,
    );
    expect(screen.getByText("Nothing to do")).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
