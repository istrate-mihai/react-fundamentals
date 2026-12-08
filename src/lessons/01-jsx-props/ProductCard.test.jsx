// src/lessons/01-jsx-props/ProductCard.test.jsx
import { render, screen } from "@testing-library/react";
import ProductCard from "./ProductCard";

describe("ProductCard", () => {
  it("shows the name and the price in lei", () => {
    render(<ProductCard name="Keyboard" priceCents={12550} />);

    expect(
      screen.getByRole("heading", { name: "Keyboard" }),
    ).toBeInTheDocument();

    expect(screen.getByText("125.50 lei")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add to cart" })).toBeEnabled();
  });

  it("disables the button and shows a badge when out of stock", () => {
    render(<ProductCard name="Mouse" priceCents={5000} inStock={false} />);
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add to cart" })).toBeDisabled();
  });

  it("renders children in a footer", () => {
    render(
      <ProductCard name="Cable" priceCents={900}>
        <small>Free delivery</small>
      </ProductCard>,
    );
    expect(screen.getByText("Free delivery").closest("footer")).not.toBeNull();
    expect(screen.queryByText("Out of stock")).not.toBeInTheDocument();
  });
});
