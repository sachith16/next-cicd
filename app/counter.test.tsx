import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./counter";

describe("Counter", () => {
  it("renders the initial count", () => {
    render(<Counter />);

    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  it("increments the count when increment is clicked", () => {
    render(<Counter />);

    fireEvent.click(screen.getByRole("button", { name: "Increment" }));

    expect(screen.getByText("Count: 2")).toBeInTheDocument();
  });

  it("decrements the count when decrement is clicked", () => {
    render(<Counter />);

    fireEvent.click(screen.getByRole("button", { name: "Decrement" }));

    expect(screen.getByText("Count: -1")).toBeInTheDocument();
  });
});
