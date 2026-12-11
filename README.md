# Asman Studio — Portfolio Platform

A responsive single-page portfolio platform built with **React + Vite** for the
**Summative Lab: Single Page Application (SPA) with React — Portfolio Platform**.

Users can browse a seeded project archive, add a project with a controlled form,
search the collection in real time, remove projects, and switch between light and
dark themes. The layout is responsive from wide desktop screens down to a 390px
mobile viewport.

**Live demo:** <https://asmanmustafa.github.io/react-portfolio-platform/>

![Desktop preview](docs/preview-full.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Mobile preview" width="330" />
</p>

## Features

- **Project archive** — three starter projects render on page load from a data module.
- **Add a project** — a controlled form (title + description) validates input and
  prepends the new project to the archive instantly.
- **Live search** — filters by title and description, case-insensitively, as the
  user types. Includes a result count and a clear-search action.
- **Remove a project** — each card has an accessible remove action.
- **Light / dark theme** — a header toggle updates CSS variables and persists the
  choice in `localStorage`.
- **Responsive editorial design** — three-column desktop grid, two-column tablet
  layout, and a single-column mobile layout with no horizontal overflow.
- **Accessibility** — semantic landmarks, labelled form controls, a skip link,
  visible focus rings, `aria-live` result counts, and reduced-motion support.

## Tech stack

| Tool | Purpose |
| --- | --- |
| React 18 | Component-based UI and state |
| Vite 6 | Development server and production build |
| Vitest + Testing Library | Automated component and utility tests |
| CSS custom properties | Theming and responsive styling (no UI library) |
| GitHub Pages | Live deployment from the `gh-pages` branch |

---

## Task 1: Define the Problem

### The challenge

The portfolio needs to be a working **single-page application**, not a static
landing page. A creative agency should be able to keep its project archive current
without editing HTML, and visitors should be able to find relevant work quickly.

### User stories

1. As a visitor, I want to see all projects on page load so that I can understand
   the kind of work the studio does.
2. As a studio owner, I want to add a project with a title and description so that
   the archive stays current.
3. As a visitor, I want to search projects by title or description so that I can
   find a specific piece of work.
4. As a visitor, I want to remove outdated projects so that the archive stays
   accurate.
5. As a visitor, I want a comfortable reading experience on any device and in
   either light or dark mode.

### Scope

In scope: project list, add form, live search, remove action, empty states,
responsive styling, and theme persistence. Out of scope: authentication, a
backend, image uploads, and routing between detail pages.

---

## Task 2: Determine the Design

### Design direction

The interface uses a warm editorial palette (paper, navy ink, indigo, and coral),
a serif display face for headings, and a clean sans-serif for UI text. The hero
introduces the platform, the add-project panel sits directly below it, and the
searchable archive closes the page. The same layout adapts at `960px` and `720px`
breakpoints.

### Component hierarchy

```text
App
├── SiteHeader
│   └── ThemeToggle
├── Hero
├── AddProjectSection
│   └── ProjectForm
├── ProjectsSection
│   ├── SearchBar
│   ├── ProjectList
│   │   └── ProjectCard
│   └── EmptyState
└── SiteFooter
```

`App` is the single owner of shared application state. Presentational children
receive only the data and callbacks they actually use.

### State and props

| State | Owner | Purpose |
| --- | --- | --- |
| `projects` | `App` | The full project archive |
| `searchTerm` | `App` | The current search query |
| `theme` | `useTheme` (consumed by `App`) | Active light/dark theme, persisted to `localStorage` |
| `title`, `description`, `error` | `ProjectForm` | Controlled inputs and inline validation |

| Component | Props | Why it needs them |
| --- | --- | --- |
| `SiteHeader` | `theme`, `onToggleTheme` | Display the current theme and trigger the toggle |
| `Hero` | `projectCount`, `visibleCount`, `featuredProjects` | Show live stats and a preview of the archive |
| `ProjectForm` | `onAddProject` | Send a validated project up to `App` |
| `ProjectsSection` | `projects`, `totalCount`, `searchTerm`, `onSearchChange`, `onClearSearch`, `onDeleteProject` | Coordinate the search toolbar, count, grid, and empty state |
| `SearchBar` | `searchTerm`, `onSearchChange` | Controlled search input |
| `ProjectList` | `projects`, `onDeleteProject` | Render the filtered collection |
| `ProjectCard` | `project`, `index`, `onDeleteProject` | Render one project and trigger its removal |
| `EmptyState` | `query`, `hasProjects`, `onClearSearch` | Explain why no cards are visible and offer a recovery action |

### Interaction flows

1. **Add** — submit → trim and validate → `onAddProject` → prepend to `projects`
   → clear the search so the new card is visible → reset the form.
2. **Search** — type → `setSearchTerm` → memoised `filterProjects` → updated grid
   and result count.
3. **Remove** — card button → `onDeleteProject(id)` → filter the array → grid and
   counts update.
4. **Theme** — toggle → `useTheme` flips state → `data-theme` on `<html>` updates
   CSS variables → choice saved to `localStorage`.

### Why this design

- State lives in the closest common ancestor, avoiding duplicated sources of truth.
- Filtering is a pure utility (`src/utils/filterProjects.js`), so it is easy to
  test and reuse.
- The form is controlled, so validation and character counters stay in sync with
  the UI.
- Props are purposeful: every prop listed above is read by its child.

---

## Task 3: Develop the Code

### Project structure

```text
portfolio-platform/
├── docs/                     # Desktop, mobile, and dark-mode previews
├── public/favicon.svg
├── src/
│   ├── __tests__/
│   │   ├── App.test.jsx
│   │   ├── filterProjects.test.js
│   │   └── setup.js
│   ├── components/
│   │   ├── AddProjectSection.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectForm.jsx
│   │   ├── ProjectList.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SiteFooter.jsx
│   │   ├── SiteHeader.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/projects.js      # Seed archive
│   ├── hooks/useTheme.js     # Theme state + persistence
│   ├── utils/filterProjects.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Implementation highlights

- **Controlled form** with `useState`, trimming, inline error messaging, and
  character counters.
- **Derived state** with `useMemo` so filtering runs only when the collection or
  query changes.
- **Stable IDs** via `crypto.randomUUID()` with a timestamp fallback.
- **Persistent theme** through a small custom hook and CSS variables.
- **Empty-state handling** that distinguishes “no projects yet” from “no search
  matches”.
- **No UI library** — all layout, colour, motion, and responsive behaviour is
  hand-written CSS.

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
Tests       11 passed (11)
```

| Suite | Tests | Coverage |
| --- | --- | --- |
| `filterProjects.test.js` | 4 | Empty query, title match, description match, no match |
| `App.test.jsx` | 7 | Initial render, add project, validation, search by title, search by description + empty state recovery, remove project, theme toggle |

### Manual QA

- Desktop at **1440px**: three-column grid, hero collage, form, and footer align.
- Mobile at **390px** (true layout viewport): single-column cards, stacked hero
  actions, no horizontal overflow (`scrollWidth === innerWidth`).
- Dark mode: all surfaces, inputs, cards, and focus states retain contrast.
- Interaction pass: add a project, search for it, clear the search, remove it, and
  toggle the theme.

### Debugging notes

- The decorative “SPA” badge initially sat behind the third showcase card; it was
  moved to the top-right of the collage with a higher stacking order.
- Card entrance animations are staggered with `animation-delay`; visual checks
  wait for the animation to settle before capturing screenshots.
- `prefers-reduced-motion` disables animations and smooth scrolling for users who
  request it.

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

### Updating the starter archive

Edit `src/data/projects.js`. Each project needs a unique `id`, a `title`, and a
`description`. The form handles new projects at runtime; the data module only
controls the initial archive.

### Maintenance guidelines

- Keep shared state in `App`; keep form state inside `ProjectForm`.
- Add new filtering rules to `src/utils/filterProjects.js` and cover them with a
  unit test.
- Use the existing CSS variables (`--bg`, `--surface`, `--accent`, `--coral`,
  etc.) when adding components so both themes stay consistent.
- Run `npm test` and `npm run build` before every push.

### Deployment

The site is deployed to GitHub Pages from the `gh-pages` branch:

```bash
npm run build
npm run deploy
```

Live URL: <https://asmanmustafa.github.io/react-portfolio-platform/>

### Future improvements

- Persist added projects in `localStorage` or connect a small API.
- Add project detail routes with React Router.
- Add sorting and category filters.
- Add image uploads or project links.

---

## Rubric alignment

| Criterion | Evidence |
| --- | --- |
| **Component Hierarchy (20)** | 12 focused components with a clear `App → section → list → card` hierarchy; reusable `ThemeToggle`, `ProjectCard`, `SearchBar`, `EmptyState` |
| **State Management (20)** | Shared state isolated in `App`; form state local to `ProjectForm`; derived filtering via `useMemo`; theme state in a custom hook with persistence |
| **Event Handling (20)** | Form submit, live search, clear search, delete, and theme toggle — all wired to visible UI feedback |
| **Passing Props (20)** | Every prop is read by its child (see the state and props table); callbacks flow down and data flows back up |
| **Styling and UX (20)** | Editorial responsive design, light/dark themes, hover/focus states, empty states, reduced-motion support, and no horizontal overflow at 390px |

## Author

**Asman Mustafa** — [github.com/asmanmustafa](https://github.com/asmanmustafa)

Built for the Moringa School React summative lab.
