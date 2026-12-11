import { describe, expect, test } from "vitest";
import { filterProjects } from "../utils/filterProjects.js";

const projects = [
  {
    id: "alpha",
    title: "Alpha Landing Page",
    description: "A marketing page for a climate startup.",
  },
  {
    id: "beta",
    title: "Beta Dashboard",
    description: "A keyboard-friendly analytics dashboard.",
  },
];

describe("filterProjects", () => {
  test("returns every project when the query is empty", () => {
    expect(filterProjects(projects, "")).toEqual(projects);
    expect(filterProjects(projects, "   ")).toEqual(projects);
  });

  test("matches titles case-insensitively", () => {
    expect(filterProjects(projects, "ALPHA")).toEqual([projects[0]]);
  });

  test("matches words inside a description", () => {
    expect(filterProjects(projects, "keyboard")).toEqual([projects[1]]);
  });

  test("returns an empty array when nothing matches", () => {
    expect(filterProjects(projects, "mobile app")).toEqual([]);
  });
});
