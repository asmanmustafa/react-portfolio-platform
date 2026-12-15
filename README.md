# Personal Project Showcase App

A responsive single-page application built with **React + Vite** for the Moringa
summative lab **Building a React-Based Personal Project Showcase App**.

The app follows the provided mock-up: a centered app header, a boxed **Add
Project** form, and a boxed project list with a search field. Visitors can view the
starter projects, add a project, search and sort the collection, edit a project
inline, and remove a project. Everything updates without a page reload.

**Live demo:** <https://asmanmustafa.github.io/react-portfolio-platform/>

![Desktop preview](docs/preview-full.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Mobile preview" width="330" />
</p>

## Features

- **Starter collection** - Project 1, Project 2, and Project 3 render on page load.
- **Add a project** - a controlled form with Title and Description fields validates
  input, prepends the new project to the list, and resets the fields.
- **Live search** - filters by title and description, case-insensitively, on every
  keystroke. Includes a result count, a clear button, a `/` focus shortcut, an
  `Escape` clear shortcut, and a helpful empty state.
- **Sort controls** - reorder the visible collection by newest, oldest, or title
  A-Z with a labelled `<select>` control.
- **Inline editing** - edit any project in place, save the changes, or cancel and
  keep the original values.
- **Remove a project** - every row has an accessible remove action.
- **Responsive layout** - the two panels stack neatly at mobile widths, controls
  stretch for touch input, and the page has no horizontal overflow.
- **Accessibility** - semantic landmarks, labelled inputs, a skip link, visible
  focus rings, `aria-live` result counts, and reduced-motion support.
- **Mock-up fidelity** - centered header title, stacked boxed sections, X-shaped
  image placeholders, and the same labels and button text as the design reference.

## Tech stack

| Tool | Purpose |
| --- | --- |
| React 18 | Component-based UI and state |
| Vite 6 | Development server and production build |
| Vitest + Testing Library | Component and utility tests |
| CSS custom properties | Design tokens and responsive styling |
| GitHub Pages | Live deployment from the `gh-pages` branch |

---

## Task 1: Define the Problem

### The challenge

A creative agency needs a single-page showcase for its project work. The current
page is static, so adding a project means editing HTML. The agency wants an
interactive React app where a team member can add a project with a title and a
description, and visitors can search the collection instantly without a page
reload.

### User stories

1. As a visitor, I want to see the project collection on page load so that I can
   understand the agency's work.
2. As a team member, I want to add a project with a title and description so that
   the showcase stays current.
3. As a visitor, I want to search by title or description so that I can find a
   specific project quickly.
4. As a visitor, I want a clear empty state when nothing matches so that I know
   the search worked and can recover.
5. As a visitor, I want to correct or remove outdated entries so that the showcase
   stays accurate.
6. As a visitor, I want to sort the list so that I can browse it in a useful order.
7. As a visitor, I want the same experience on my phone as on desktop.

### Scope

In scope: the project collection, the add form, live search, sorting, inline
editing, the remove action, empty states, responsive styling, and accessibility
basics. Out of scope: authentication, a backend or database, image uploads, and
project detail pages.

---

## Task 2: Determine the Design

### Mock-up alignment

The interface follows the supplied mock-up:

1. A full-width header with **Personal Project Showcase App** centered.
2. A stacked **Add Project** card with Title and Description fields and an **Add**
   button.
3. A **Projects** card with **Search Projects** at the top, a divider, and one row
   per project containing an image placeholder, title, and description.
4. A single-column layout at every breakpoint, with the content constrained to a
   comfortable reading width on desktop.

The wireframe is intentionally grayscale, so the implementation uses a warm paper
palette, fine borders, soft shadows, and a near-black primary action to make the
same structure feel finished without changing it. The sort control, edit action,
and footer are small UX additions that sit inside the mock-up's structure.

### Component hierarchy

```text
App
├── SiteHeader
├── AddProjectSection
│   └── ProjectForm
│       └── Button
├── ProjectsSection
│   ├── SearchBar
│   ├── SortControl
│   ├── ProjectList
│   │   └── ProjectCard
│   │       ├── Button
│   │       └── ProjectForm (edit mode)
│   │           └── Button
│   └── EmptyState
│       └── Button
└── SiteFooter
```

`App` calls the `useProjects` custom hook, which wraps a `useReducer` store and
owns the shared application state. Presentational children receive only the data
and callbacks they use. `Button` is a reusable primitive used by the form, the
empty state, and the card; this keeps button styling and behaviour consistent
across the tree.

### State management

| State | Owner | Updated by | Purpose |
| --- | --- | --- | --- |
| `projects` | `useProjects` (`useReducer`) | `ADD_PROJECT`, `UPDATE_PROJECT`, `DELETE_PROJECT` | The full project collection |
| `searchTerm` | `useProjects` (`useReducer`) | `SET_SEARCH_TERM`, `CLEAR_SEARCH` | The current search query |
| `sortOrder` | `useProjects` (`useReducer`) | `SET_SORT_ORDER` | The visible list ordering |
| `visibleProjects` | `useProjects` (`useMemo`) | Derived | Filtered and sorted list; never stored twice |
| `isEditing` | `ProjectCard` (`useState`) | Edit/Save/Cancel buttons | Local UI state for one card |
| `title`, `description`, `error` | `ProjectForm` (`useState`) | Input `onChange` | Controlled inputs and inline validation |

The reducer lives in `src/state/projectsReducer.js` and is pure, which makes every
transition easy to unit test. `useProjects` exposes intention-revealing handlers
(`addProject`, `updateProject`, `deleteProject`, `setSearchTerm`, `setSortOrder`,
`clearSearch`) so components never dispatch raw actions or touch the reducer
directly.

### Props contract

| Component | Props | Why it needs them |
| --- | --- | --- |
| `AddProjectSection` | `onAddProject` | Passes the submit handler down to the form |
| `ProjectForm` | `onSubmit`, `initialValues`, `submitLabel`, `note`, `onCancel`, `resetOnSubmit`, `idPrefix` | One reusable form for both "add" and "edit" modes |
| `ProjectsSection` | `projects`, `totalCount`, `searchTerm`, `sortOrder`, `onSearchChange`, `onSortChange`, `onClearSearch`, `onDeleteProject`, `onEditProject` | Coordinates the toolbar, count, list, and empty state |
| `SearchBar` | `searchTerm`, `onSearchChange` | Controlled search input, clear button, and keyboard shortcuts |
| `SortControl` | `sortOrder`, `onSortChange` | Controlled sort `<select>` |
| `ProjectList` | `projects`, `onDeleteProject`, `onEditProject` | Maps projects to cards and forwards the actions |
| `ProjectCard` | `project`, `index`, `onDeleteProject`, `onEditProject` | Renders one row, owns its edit toggle, and reports updates |
| `EmptyState` | `query`, `hasProjects`, `onClearSearch` | Explains why no rows are visible and offers a recovery action |
| `Button` | `variant`, `type`, `className`, `...props` | Reusable, style-consistent button primitive |

Every prop listed above is read by the receiving component. Callbacks flow down
from `App`; data flows back up through those callbacks, so the reducer stays the
single source of truth.

### Interaction flows

1. **Add** - submit -> trim and validate -> `addProject(details)` -> `ADD_PROJECT`
   prepends the project, clears the search, and resets sorting -> the form resets.
2. **Search** - type -> `setSearchTerm` -> `SET_SEARCH_TERM` -> `filterProjects`
   derives the visible rows and count.
3. **Clear** - clear button or `Escape` -> `clearSearch` -> `CLEAR_SEARCH` -> the
   full collection returns.
4. **Sort** - choose an option -> `setSortOrder` -> `SET_SORT_ORDER` ->
   `sortProjects` derives the order without mutating the source array.
5. **Edit** - edit button -> card enters local edit mode -> submit ->
   `updateProject(id, updates)` -> `UPDATE_PROJECT` merges the changes -> card
   leaves edit mode.
6. **Remove** - row button -> `deleteProject(id)` -> `DELETE_PROJECT` filters the
   array -> rows and count update.

### Why this design

- A reducer gives every state change a name and keeps transitions predictable.
- Filtering and sorting are pure utilities (`src/utils/`), so the rules are small,
  reusable, and unit-testable.
- `visibleProjects` is derived with `useMemo` instead of stored, so the collection
  and its view can never disagree.
- Form state is local because it is only needed until submit; edit mode is local
  to one card for the same reason.
- The mock-up's simple structure is preserved instead of adding unrelated pages or
  navigation.

---

## Task 3: Develop the Code

### Project structure

The Vite project separates components, hooks, state, styles, tests, data, and
utilities:

```text
portfolio-platform/
├── docs/                     # Desktop and mobile previews
├── public/favicon.svg
├── src/
│   ├── __tests__/
│   │   ├── App.test.jsx
│   │   ├── filterProjects.test.js
│   │   ├── projectsReducer.test.js
│   │   ├── sortProjects.test.js
│   │   └── setup.js
│   ├── components/
│   │   ├── AddProjectSection.jsx
│   │   ├── Button.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Icons.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectForm.jsx
│   │   ├── ProjectList.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SiteFooter.jsx
│   │   ├── SiteHeader.jsx
│   │   └── SortControl.jsx
│   ├── hooks/
│   │   └── useProjects.js    # Reducer store, derived list, handlers
│   ├── state/
│   │   └── projectsReducer.js
│   ├── styles/
│   │   └── index.css         # Tokens, layout, and responsive rules
│   ├── data/projects.js      # Starter collection
│   ├── utils/
│   │   ├── filterProjects.js
│   │   └── sortProjects.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Implementation highlights

- **Reducer-backed state hook** (`useProjects`) wrapping `useReducer` around the
  project collection, search term, and sort order, with memoised derived output
  and stable callbacks.
- **Pure reducer** (`projectsReducer`) with named actions for add, update, delete,
  search, clear, and sort.
- **Reusable form** (`ProjectForm`) shared by the add panel and inline card
  editing, with controlled inputs, trimming, validation, and an optional reset.
- **Derived data** with `useMemo` plus pure `filterProjects` and `sortProjects`
  utilities that never mutate the source array.
- **Reusable primitive** (`Button`) so the form, empty state, and card actions use
  one variant-aware button implementation.
- **Stable IDs** via `crypto.randomUUID()` with a timestamp fallback.
- **Keyboard support** - `/` focuses search and `Escape` clears it, ignoring the
  shortcuts while another field is focused.
- **No UI library** - all layout, colour, typography, motion, and responsive
  behaviour is hand-written CSS.
- **Mock-up details** - the X-shaped image placeholders, centered title, labels,
  and button copy match the provided design.

### Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually <http://localhost:5173>).

```bash
npm run build     # production bundle in dist/
npm run preview   # preview the production build
```

---

## Task 4: Test and Debug

### Automated tests

```bash
npm test
```

Result:

```text
Test Files  4 passed (4)
Tests       21 passed (21)
```

| Suite | Tests | Coverage |
| --- | --- | --- |
| `filterProjects.test.js` | 4 | Empty query, title match, description match, no match |
| `projectsReducer.test.js` | 4 | Add + reset, update, delete, search + sort transitions |
| `sortProjects.test.js` | 4 | Newest, oldest, title A-Z, and source-array immutability |
| `App.test.jsx` | 9 | Initial render, add, validation, title search, description search + empty-state recovery, remove, sort, inline edit, keyboard shortcuts |

The component tests exercise the same paths a user takes: type a title and
description, submit, search by a title, search by a description, clear an empty
result, sort the list, edit a row, use `/` and `Escape`, and remove a row.

### Manual QA

- **Desktop 1440px** - both panels span the content column, the search and sort
  controls align, and the rows remain readable.
- **Desktop 1024px** - the layout keeps the mock-up's proportions; the header,
  panels, and footer stay centered.
- **Mobile 390px** - panels stack, the search and sort controls stack, the Add
  button becomes full width, and `scrollWidth === innerWidth` (no horizontal
  overflow).
- **Interaction pass** - added "Atlas Weather", sorted oldest/newest, edited
  "Project 1", pressed `/`, searched `Project 2`, pressed `Escape`, and removed
  the edited project; all counts and rows updated correctly.
- **Console** - no browser errors during the interaction pass.

### Debugging notes

- The search is reset when a project is added so the new row is visible even if a
  filter was active; sorting also resets to "newest" so the new row appears first.
- The empty state distinguishes "no projects yet" from "no search matches", and
  both paths offer the next action.
- The card action buttons are intentionally quiet at rest, become fully visible on
  hover or keyboard focus, and stay visible on touch devices.
- The keyboard shortcut listener ignores `/` while an input, textarea, or select is
  focused to avoid hijacking normal typing.
- The edit form reuses the add form with a fixed `idPrefix`, so two forms never
  share input IDs.
- The layout was checked at a true 390px viewport (not just a resized Chrome
  window) to catch overflow issues.

---

## Task 5: Document and Maintain

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Publish `dist/` to the `gh-pages` branch |

### Updating the starter collection

Edit `src/data/projects.js`. Each project needs a unique `id`, a `title`, and a
`description`. The starter entries mirror the mock-up placeholders; replace them
with real project work when the showcase goes live. Projects added through the
form live in React state for the current session.

### Maintenance guidelines

- Add new project actions as named cases in `projectsReducer` and expose a
  handler from `useProjects`; keep components unaware of action objects.
- Keep form state inside `ProjectForm` and edit-mode state inside `ProjectCard`.
- Add filtering rules to `src/utils/filterProjects.js` and sorting rules to
  `src/utils/sortProjects.js`; cover both with unit tests.
- Use the existing CSS custom properties (`--page`, `--surface`, `--ink`, `--line`,
  etc.) when adding UI so the palette stays consistent.
- Run `npm test` and `npm run build` before every push.
- Keep the component tree shallow; the mock-up does not need routing or a global
  state library.

### Deployment

The site is deployed to GitHub Pages from the `gh-pages` branch:

```bash
npm run build
npm run deploy
```

Live URL: <https://asmanmustafa.github.io/react-portfolio-platform/>

### Future improvements

- Persist added projects in `localStorage` or connect a small API.
- Add image uploads or image URLs instead of placeholders.
- Add project detail pages with React Router if the showcase grows.
- Add category filters or undo for destructive actions.

---

## Rubric alignment

| Criterion | Evidence |
| --- | --- |
| **Component Hierarchy (20)** | Thirteen focused components with a clear `App -> section -> toolbar -> list -> card -> form` hierarchy; a reusable `Button` primitive; one `ProjectForm` serving both add and edit modes |
| **State Management (20)** | `useReducer` store with named actions (`ADD_PROJECT`, `UPDATE_PROJECT`, `DELETE_PROJECT`, `SET_SEARCH_TERM`, `CLEAR_SEARCH`, `SET_SORT_ORDER`); memoised derived list; local form and edit state; pure reducer covered by unit tests |
| **Event Handling (20)** | Form submit, live search, sort change, edit/save/cancel, remove, clear search, and `/`/`Escape` keyboard shortcuts - each wired to visible UI feedback and covered by tests |
| **Passing Props (20)** | Documented props contract; data flows down, callbacks flow up; every prop is consumed; the same reusable form receives different props per mode |
| **Styling and UX (20)** | Mock-up-aligned layout, responsive breakpoints, hover/focus states, empty states, accessible labels, reduced-motion support, and no horizontal overflow at 390px |

## Submission checklist

- [x] React + Vite single-page application
- [x] `components`, `hooks`, `state`, `utils`, `styles`, and `__tests__` directories
- [x] Mock-up structure implemented
- [x] Add, search, clear, sort, edit, and remove interactions
- [x] Automated tests passing (21/21)
- [x] Production build passing
- [x] Responsive design verified at 1440px, 1024px, and 390px
- [x] README documents Tasks 1-5
- [x] Deployed to GitHub Pages

## Author

**Asman Mustafa** - [github.com/asmanmustafa](https://github.com/asmanmustafa)

Built for the Moringa School React summative lab.
