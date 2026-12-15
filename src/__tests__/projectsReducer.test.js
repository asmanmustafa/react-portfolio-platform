import { describe, expect, test } from "vitest";
import {
  createProjectsState,
  projectsReducer,
} from "../state/projectsReducer.js";

const starterProjects = [
  { id: "one", title: "Project One", description: "First project" },
  { id: "two", title: "Project Two", description: "Second project" },
];

describe("projectsReducer", () => {
  test("adds a project first, clears search, and resets sorting", () => {
    const state = {
      ...createProjectsState(starterProjects),
      searchTerm: "one",
      sortOrder: "oldest",
    };

    const nextState = projectsReducer(state, {
      type: "ADD_PROJECT",
      project: { id: "three", title: "Project Three", description: "Third" },
    });

    expect(nextState.projects[0].id).toBe("three");
    expect(nextState.projects).toHaveLength(3);
    expect(nextState.searchTerm).toBe("");
    expect(nextState.sortOrder).toBe("newest");
  });

  test("updates the matching project without changing the count", () => {
    const state = createProjectsState(starterProjects);

    const nextState = projectsReducer(state, {
      type: "UPDATE_PROJECT",
      project: { id: "two", title: "Updated Two" },
    });

    expect(nextState.projects[1]).toMatchObject({
      id: "two",
      title: "Updated Two",
      description: "Second project",
    });
    expect(nextState.projects).toHaveLength(2);
  });

  test("deletes a project by id", () => {
    const state = createProjectsState(starterProjects);

    const nextState = projectsReducer(state, {
      type: "DELETE_PROJECT",
      projectId: "one",
    });

    expect(nextState.projects).toEqual([starterProjects[1]]);
  });

  test("updates search and sort values", () => {
    const state = createProjectsState(starterProjects);

    const searchedState = projectsReducer(state, {
      type: "SET_SEARCH_TERM",
      searchTerm: "two",
    });
    const sortedState = projectsReducer(searchedState, {
      type: "SET_SORT_ORDER",
      sortOrder: "title",
    });

    expect(sortedState.searchTerm).toBe("two");
    expect(sortedState.sortOrder).toBe("title");
  });
});
