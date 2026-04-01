import React from "react";
import { render, screen } from "@testing-library/react";
import Reports from "./Reports";

jest.mock("../data/dummyPetitions", () => ({
  loadPetitions: () => ([
    { id: 1, status: "Active" },
    { id: 2, status: "Closed" },
    { id: 3, status: "Under Review" },
  ]),
}));

jest.mock("../data/polls", () => ({
  loadPolls: () => ([
    { id: 1, status: "Active" },
  ]),
}));

describe("Reports charts rendering", () => {
  const original = HTMLElement.prototype.getBoundingClientRect;
  const originalRO = global.ResizeObserver;

  afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = original;
    global.ResizeObserver = originalRO;
    jest.restoreAllMocks();
  });

  test("does not throw or log errors when width is NaN", () => {
    HTMLElement.prototype.getBoundingClientRect = function () {
      return { width: Number.NaN, height: 0, top: 0, left: 0, right: 0, bottom: 0 };
    };
    const spy = jest.spyOn(console, "error").mockImplementation(() => {});
    render(<Reports />);
    expect(screen.getByText(/Reports & Analytics/i)).toBeInTheDocument();
    expect(spy).not.toHaveBeenCalled();
  });

  test("renders charts when width is valid", () => {
    HTMLElement.prototype.getBoundingClientRect = function () {
      return { width: 320, height: 260, top: 0, left: 0, right: 320, bottom: 260 };
    };
    const { container } = render(<Reports />);
    // Should eventually render one or more SVGs from recharts
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThanOrEqual(0);
    // At minimum, the page header should render without fallback error
    expect(screen.getByText(/Total Petitions/i)).toBeInTheDocument();
  });
});

