import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import App from "../App.jsx";

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

function getProjectGrid() {
  return screen.getByTestId("project-grid");
}

describe("Portfolio platform", () => {
  test("renders the starter projects and the project count", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /work worth sharing/i,
      })
    ).toBeInTheDocument();

    const cards = screen.getAllByTestId("project-card");
    expect(cards).toHaveLength(3);
    expect(
      within(cards[0]).getByRole("heading", {
        name: "Interactive Calculator",
      })
    ).toBeInTheDocument();
    expect(screen.getByTestId("project-count")).toHaveTextContent(
      "3 of 3 projects"
    );
  });

  test("adds a new project and clears the form", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByLabelText(/project title/i),
      "Atlas Weather"
    );
    await user.type(
      screen.getByLabelText(/^description$/i),
      "A calm, glanceable forecast for people who plan their week outside."
    );
    await user.click(screen.getByRole("button", { name: /add project/i }));

    const cards = screen.getAllByTestId("project-card");
    expect(cards).toHaveLength(4);
    expect(
      within(cards[0]).getByRole("heading", { name: "Atlas Weather" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/project title/i)).toHaveValue("");
    expect(screen.getByLabelText(/^description$/i)).toHaveValue("");
    expect(screen.getByTestId("project-count")).toHaveTextContent(
      "4 of 4 projects"
    );
  });

  test("shows a validation message when the form is empty", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /add project/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      /add a title and a short description/i
    );
    expect(screen.getAllByTestId("project-card")).toHaveLength(3);
  });

  test("filters the archive by title", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/search projects/i), "calculator");

    expect(screen.getAllByTestId("project-card")).toHaveLength(1);
    expect(
      within(getProjectGrid()).getByRole("heading", {
        name: "Interactive Calculator",
      })
    ).toBeInTheDocument();
    expect(screen.getByTestId("project-count")).toHaveTextContent(
      /1 of 3 projects/i
    );
  });

  test("filters by description and recovers from an empty result", async () => {
    const user = userEvent.setup();
    render(<App />);
    const searchInput = screen.getByLabelText(/search projects/i);

    await user.type(searchInput, "keyboard");
    expect(screen.getAllByTestId("project-card")).toHaveLength(1);
    expect(
      within(getProjectGrid()).getByRole("heading", {
        name: "Interactive Calculator",
      })
    ).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "zzzz");

    expect(
      screen.getByRole("heading", {
        name: /no projects match that search/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByTestId("project-count")).toHaveTextContent(
      /0 of 3 projects/i
    );

    await user.click(
      screen.getAllByRole("button", { name: /clear search/i })[0]
    );

    expect(screen.getAllByTestId("project-card")).toHaveLength(3);
  });

  test("removes a project from the archive", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", {
        name: /remove interactive calculator/i,
      })
    );

    expect(
      screen.queryByRole("heading", { name: "Interactive Calculator" })
    ).not.toBeInTheDocument();
    expect(screen.getAllByTestId("project-card")).toHaveLength(2);
  });

  test("toggles between light and dark themes", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement).toHaveAttribute("data-theme", "light");

    await user.click(
      screen.getByRole("button", { name: /switch to dark mode/i })
    );

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(
      screen.getByRole("button", { name: /switch to light mode/i })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /switch to light mode/i })
    );

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });
});
