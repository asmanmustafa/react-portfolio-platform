import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import App from "../App.jsx";

describe("Personal Project Showcase App", () => {
  test("renders the header, starter projects, and project count", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Personal Project Showcase App",
      })
    ).toBeInTheDocument();

    const cards = screen.getAllByTestId("project-card");
    expect(cards).toHaveLength(3);
    expect(
      within(cards[0]).getByRole("heading", { name: "Project 1" })
    ).toBeInTheDocument();
    expect(
      within(cards[1]).getByRole("heading", { name: "Project 2" })
    ).toBeInTheDocument();
    expect(
      within(cards[2]).getByRole("heading", { name: "Project 3" })
    ).toBeInTheDocument();

    expect(screen.getByTestId("project-count")).toHaveTextContent("3 projects");
  });

  test("adds a project, shows it first, and resets the form", async () => {
    const user = userEvent.setup();
    render(<App />);

    const titleInput = screen.getByLabelText(/^title$/i);
    const descriptionInput = screen.getByLabelText(/^description$/i);

    await user.type(titleInput, "Atlas Weather");
    await user.type(
      descriptionInput,
      "A calm, glanceable forecast for people who plan their week outside."
    );
    await user.click(screen.getByRole("button", { name: /add/i }));

    const cards = screen.getAllByTestId("project-card");
    expect(cards).toHaveLength(4);
    expect(
      within(cards[0]).getByRole("heading", { name: "Atlas Weather" })
    ).toBeInTheDocument();

    expect(titleInput).toHaveValue("");
    expect(descriptionInput).toHaveValue("");
    expect(screen.getByTestId("project-count")).toHaveTextContent("4 projects");
  });

  test("shows a validation message when the form is submitted empty", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      /add a title and a description/i
    );
    expect(screen.getAllByTestId("project-card")).toHaveLength(3);
  });

  test("filters the list by title as the user types", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByPlaceholderText(/Search Projects/i),
      "Project 2"
    );

    expect(screen.getAllByTestId("project-card")).toHaveLength(1);
    expect(screen.getByText("Project 2")).toBeInTheDocument();
    expect(screen.queryByText("Project 1")).not.toBeInTheDocument();
    expect(screen.queryByText("Project 3")).not.toBeInTheDocument();
    expect(screen.getByTestId("project-count")).toHaveTextContent(
      "1 of 3 projects"
    );
  });

  test("filters by description and recovers from an empty result", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/^title$/i), "Atlas Weather");
    await user.type(
      screen.getByLabelText(/^description$/i),
      "A calm, glanceable forecast for people who plan their week outside."
    );
    await user.click(screen.getByRole("button", { name: /add/i }));

    const searchInput = screen.getByPlaceholderText(/Search Projects/i);

    await user.type(searchInput, "glanceable");
    expect(screen.getAllByTestId("project-card")).toHaveLength(1);
    expect(screen.getByText("Atlas Weather")).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "zzzz");

    expect(
      screen.getByRole("heading", { name: /no projects found/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("project-count")).toHaveTextContent(
      "0 of 4 projects"
    );

    await user.click(
      within(screen.getByRole("status")).getByRole("button", {
        name: /clear search/i,
      })
    );

    expect(screen.getAllByTestId("project-card")).toHaveLength(4);
    expect(searchInput).toHaveValue("");
  });

  test("removes a project from the showcase", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /remove project 1/i })
    );

    expect(screen.queryByText("Project 1")).not.toBeInTheDocument();
    expect(screen.getAllByTestId("project-card")).toHaveLength(2);
    expect(screen.getByTestId("project-count")).toHaveTextContent("2 projects");
  });

  test("sorts projects with the sort control", async () => {
    const user = userEvent.setup();
    render(<App />);

    const sortControl = screen.getByLabelText(/sort by/i);

    await user.selectOptions(sortControl, "oldest");
    let cards = screen.getAllByTestId("project-card");
    expect(
      within(cards[0]).getByRole("heading", { name: "Project 3" })
    ).toBeInTheDocument();

    await user.selectOptions(sortControl, "newest");
    cards = screen.getAllByTestId("project-card");
    expect(
      within(cards[0]).getByRole("heading", { name: "Project 1" })
    ).toBeInTheDocument();
  });

  test("edits a project inline and saves the changes", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /edit project 1/i })
    );

    const card = screen.getAllByTestId("project-card")[0];
    const titleInput = within(card).getByLabelText(/^title$/i);
    const descriptionInput = within(card).getByLabelText(/^description$/i);

    await user.clear(titleInput);
    await user.type(titleInput, "Portfolio Redesign");
    await user.clear(descriptionInput);
    await user.type(descriptionInput, "A refreshed case study layout.");
    await user.click(within(card).getByRole("button", { name: /save/i }));

    expect(screen.getByText("Portfolio Redesign")).toBeInTheDocument();
    expect(
      screen.getByText("A refreshed case study layout.")
    ).toBeInTheDocument();
    expect(screen.getAllByTestId("project-card")).toHaveLength(3);
    expect(screen.getByTestId("project-count")).toHaveTextContent("3 projects");
  });

  test("focuses search with / and clears it with Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.keyboard("/");
    const searchInput = screen.getByPlaceholderText(/Search Projects/i);
    expect(searchInput).toHaveFocus();

    await user.type(searchInput, "Project 2");
    expect(screen.getAllByTestId("project-card")).toHaveLength(1);

    await user.keyboard("{Escape}");
    expect(searchInput).toHaveValue("");
    expect(screen.getAllByTestId("project-card")).toHaveLength(3);
  });
});
