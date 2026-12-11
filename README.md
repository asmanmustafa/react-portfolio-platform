# Personal Project Showcase App

A responsive single-page application built with **React + Vite** for the Moringa
summative lab **Building a React-Based Personal Project Showcase App**.

The app follows the provided mock-up: a centered app header, a boxed **Add
Project** form, and a boxed project list with a search field. Visitors can view the
starter projects, add a project, search the collection in real time, clear the
search, and remove a project. Everything updates without a page reload.

**Live demo:** <https://asmanmustafa.github.io/react-portfolio-platform/>

![Desktop preview](docs/preview-full.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Mobile preview" width="330" />
</p>

## Features

- **Starter collection** — Project 1, Project 2, and Project 3 render on page load.
- **Add a project** — a controlled form with Title and Description fields validates
  input, prepends the new project to the list, and resets the fields.
- **Live search** — filters by title and description, case-insensitively, on every
  keystroke. Includes a result count, a clear button, and a helpful empty state.
- **Remove a project** — every row has an accessible remove action.
- **Responsive layout** — the two panels stack neatly at mobile widths, fields and
  buttons stretch for touch input, and the page has no horizontal overflow.
- **Accessibility** — semantic landmarks, labelled inputs, a skip link, visible
  focus rings, `aria-live` result counts, and reduced-motion support.
- **Mock-up fidelity** — centered header title, stacked boxed sections, X-shaped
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
5. As a visitor, I want to remove outdated entries so that the showcase stays
   accurate.
6. As a visitor, I want the same experience on my phone as on desktop.

### Scope

In scope: the project collection, the add form, live search, clear search, remove
action, empty states, responsive styling, and accessibility basics. Out of scope:
authentication, a backend or database, image uploads, and project detail pages.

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
same structure feel finished without changing it.

### Component hierarchy

```text
App
├── SiteHeader
├── AddProjectSection
│   └── ProjectForm
├── ProjectsSection
│   ├── SearchBar
│   ├── ProjectList
│   │   └── ProjectCard
│   └── EmptyState
└── SiteFooter
```

`App` calls the `useProjects` custom hook, which owns the shared application
state. Presentational children receive only the data and callbacks they use.

### State and props

| State | Owner | Purpose |
| --- | --- | --- |
| `projects` | `App` via `useProjects` | The full project collection |
| `searchTerm` | `App` via `useProjects` | The current search query |
| `title`, `description`, `error` | `ProjectForm` | Controlled inputs and inline validation |

| Component | Props | Why it needs them |
| --- | --- | --- |
| `ProjectForm` | `onAddProject` | Sends a validated project up to `App` |
| `ProjectsSection` | `projects`, `totalCount`, `searchTerm`, `onSearchChange`, `onClearSearch`, `onDeleteProject` | Coordinates the search toolbar, result count, list, and empty state |
| `SearchBar` | `searchTerm`, `onSearchChange` | Controlled search input and clear button |
| `ProjectList` | `projects`, `onDeleteProject` | Renders the filtered collection |
| `ProjectCard` | `project`, `index`, `onDeleteProject` | Renders one project row and triggers its removal |
| `EmptyState` | `query`, `hasProjects`, `onClearSearch` | Explains why no rows are visible and offers a recovery action |

### Interaction flows

1. **Add** — submit → trim and validate → `onAddProject` → prepend to `projects`
   → clear the search so the new row is visible → reset the form.
2. **Search** — type → `setSearchTerm` → `filterProjects` → updated rows and count.
3. **Clear** — clear button → `setSearchTerm("")` → full collection returns.
4. **Remove** — row button → `onDeleteProject(id)` → filter the array → rows and
   count update.

### Why this design

- Shared state lives in one hook, so the form and the list cannot disagree.
- Filtering is a pure utility (`src/utils/filterProjects.js`), which keeps the
  component logic small and makes the search rules easy to test.
- The form is controlled, so validation and the reset behaviour stay predictable.
- The list is derived from `projects` and `searchTerm` with `useMemo`, so it only
  recalculates when one of them changes.
- The mock-up's simple structure is preserved instead of adding unrelated pages or
  navigation.

---

## Task 3: Develop the Code

### Project structure

The Vite project separates components, hooks, styles, tests, data, and utilities:

```text
portfolio-platform/
├── docs/                     # Desktop and mobile previews
├── public/favicon.svg
├── src/
│   ├── __tests__/
│   │   ├── App.test.jsx
│   │   ├── filterProjects.test.js
│   │   └── setup.js
│   ├── components/
│   │   ├── AddProjectSection.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Icons.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectForm.jsx
│   │   ├── ProjectList.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SiteFooter.jsx
│   │   └── SiteHeader.jsx
│   ├── hooks/
│   │   └── useProjects.js    # Collection, search, and handlers
│   ├── styles/
│   │   └── index.css         # Tokens, layout, and responsive rules
│   ├── data/projects.js      # Starter collection
│   ├── utils/filterProjects.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Implementation highlights

- **Custom state hook** (`useProjects`) that owns the project collection, search
  term, derived list, and add/remove/clear handlers.
- **Controlled form** with `useState`, trimming, inline error messaging, and a
  reset after a successful submission.
- **Derived filtering** with `useMemo` and a pure utility function.
- **Stable IDs** via `crypto.randomUUID()` with a timestamp fallback.
- **Separate concerns** — layout, form, search, list, card, and empty state each
  have a focused component.
- **No UI library** — all layout, colour, typography, motion, and responsive
  behaviour is hand-written CSS.
- **Mock-up details** — the X-shaped image placeholders, centered title, labels,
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
Test Files  2 passed (2)
Tests       10 passed (10)
```

| Suite | Tests | Coverage |
| --- | --- | --- |
| `filterProjects.test.js` | 4 | Empty query, title match, description match, no match |
| `App.test.jsx` | 6 | Initial render, add project, validation, title search, description search + empty-state recovery, remove project |

The component tests exercise the same paths a user takes: type a title and
description, submit, search by a title, search by a description, clear an empty
result, and remove a row.

### Manual QA

- **Desktop 1440px** — both panels span the content column, the form fields align,
  and the rows remain readable.
- **Desktop 1024px** — the layout keeps the mock-up's proportions; the header,
  panels, and footer stay centered.
- **Mobile 390px** — panels stack, the Add button becomes full width, the fields
  remain comfortable to tap, and `scrollWidth === innerWidth` (no horizontal
  overflow).
- **Interaction pass** — added “Atlas Weather”, searched `glanceable`, cleared the
  search, removed the project, and confirmed the empty state with a no-match
  search.
- **Console** — no browser errors during the interaction pass.

### Debugging notes

- The search is reset when a project is added so the new row is visible even if a
  filter was active.
- The empty state distinguishes “no projects yet” from “no search matches”, and
  both paths offer the next action.
- The remove button is intentionally quiet at rest, becomes fully visible on
  hover or keyboard focus, and stays visible on touch devices.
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

- Keep shared state in `useProjects` (called by `App`); keep form state inside
  `ProjectForm`.
- Add filtering rules to `src/utils/filterProjects.js` and cover them with a unit
  test.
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
- Add sorting or category filters alongside search.

---

## Rubric alignment

| Criterion | Evidence |
| --- | --- |
| **Component Hierarchy (20)** | Ten focused components with a clear `App → section → list → card` hierarchy; reusable `ProjectCard`, `SearchBar`, and `EmptyState` |
| **State Management (20)** | Shared state isolated in `useProjects` (called by `App`); controlled form state in `ProjectForm`; derived filtering via `useMemo`; add, clear, and remove handlers |
| **Event Handling (20)** | Form submit, live search, clear search, and remove — all wired to visible UI feedback |
| **Passing Props (20)** | Every prop is read by its child (see the state and props tables); callbacks flow down and data flows back up |
| **Styling and UX (20)** | Mock-up-aligned layout, responsive breakpoints, hover/focus states, empty states, accessible labels, reduced-motion support, and no horizontal overflow at 390px |

## Submission checklist

- [x] React + Vite single-page application
- [x] `components`, `hooks`, `styles`, and `__tests__` directories
- [x] Mock-up structure implemented
- [x] Add, search, clear, and remove interactions
- [x] Automated tests passing (10/10)
- [x] Production build passing
- [x] Responsive design verified at 1440px, 1024px, and 390px
- [x] README documents Tasks 1–5
- [x] Deployed to GitHub Pages

## Author

**Asman Mustafa** — [github.com/asmanmustafa](https://github.com/asmanmustafa)

Built for the Moringa School React summative lab.
