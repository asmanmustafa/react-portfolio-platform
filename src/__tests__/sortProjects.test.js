import { describe, expect, test } from "vitest";
import { sortProjects } from "../utils/sortProjects.js";

const projects = [
  { id: "beta", title: "Beta Dashboard" },
  { id: "alpha", title: "alpha landing page" },
  { id: "gamma", title: "Gamma Notes" },
];

describe("sortProjects", () => {
  test("keeps insertion order for newest first", () => {
    expect(sortProjects(projects, "newest")).toEqual(projects);
  });

  test("reverses the collection for oldest first", () => {
    expect(sortProjects(projects, "oldest").map((project) => project.id)).toEqual([
      "gamma",
      "alpha",
      "beta",
    ]);
  });

  test("sorts titles alphabetically without case sensitivity", () => {
    expect(sortProjects(projects, "title").map((project) => project.title)).toEqual([
      "alpha landing page",
      "Beta Dashboard",
      "Gamma Notes",
    ]);
  });

  test("does not mutate the original collection", () => {
    const originalOrder = projects.map((project) => project.id);

    sortProjects(projects, "oldest");
    sortProjects(projects, "title");

    expect(projects.map((project) => project.id)).toEqual(originalOrder);
  });
});
