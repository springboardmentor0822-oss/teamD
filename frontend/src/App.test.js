import React from "react";
import { render, screen } from "@testing-library/react";
import Reports from "./pages/Reports";

jest.mock("./data/dummyPetitions", () => ({
  loadPetitions: () => ([
    { id: 1, status: "Active" },
    { id: 2, status: "Closed" },
  ]),
}));

jest.mock("./data/polls", () => ({
  loadPolls: () => ([
    { id: 1, status: "Active" },
  ]),
}));

test("renders Reports header without errors", () => {
  // Prevent NaN width in jsdom
  const original = HTMLElement.prototype.getBoundingClientRect;
  HTMLElement.prototype.getBoundingClientRect = function () {
    return { width: 320, height: 260, top: 0, left: 0, right: 320, bottom: 260 };
  };
  render(<Reports />);
  expect(screen.getByText(/Reports & Analytics/i)).toBeInTheDocument();
  HTMLElement.prototype.getBoundingClientRect = original;
});
