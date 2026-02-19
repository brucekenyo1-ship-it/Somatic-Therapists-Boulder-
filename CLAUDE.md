# CLAUDE.md — AI Assistant Guide for Somatic Therapists Boulder

This file provides context for AI assistants (Claude and others) working in this repository.

---

## Project Overview

A static, single-page directory website listing somatic therapy practitioners in Boulder, Colorado. The site allows visitors to browse, search, and filter therapists by modality (e.g., Somatic Experiencing, EMDR, Hakomi). All data is embedded directly in the HTML; there is no backend, database, or build process.

**Live project:** `index.html` can be opened directly in a browser or served by any static file server.

---

## Repository Structure

```
/
├── index.html      # Entire page markup + all therapist data (751 lines)
├── app.js          # Client-side filtering, search, and keyboard shortcuts (116 lines)
├── styles.css      # Full design system and responsive layout (831 lines)
└── CLAUDE.md       # This file
```

There are no build artifacts, `node_modules`, configuration files, or test directories.

---

## Technology Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Markup     | HTML5 (semantic elements)           |
| Styling    | CSS3 (custom properties, Grid, Flexbox) |
| Scripting  | Vanilla JavaScript ES6+ (IIFE)      |
| Fonts      | Google Fonts (Playfair Display, Inter) |
| Build tool | None — zero dependencies            |
| Testing    | None — manual testing only          |
| Package mgr| None — no package.json              |

---

## Key Conventions

### HTML (`index.html`)

- All therapist profiles live inside `<article class="card">` elements within `#directory`.
- Each card uses two data attributes for filtering:
  - `data-tags` — space-separated modality slugs (e.g., `"se hakomi ifs"`)
  - CSS class `bodywork` — added when the therapist integrates physical bodywork
- Navigation anchors (`href="#section-id"`) drive smooth-scroll navigation.
- Accessibility: star ratings use `aria-label`; semantic elements (`header`, `nav`, `section`, `footer`) are preferred throughout.

#### Adding a new therapist card

Copy an existing `<article class="card ...">` block and update:
1. `data-tags` — add appropriate modality slugs from the list below.
2. Add `bodywork` class if applicable.
3. Avatar initials, name, credentials, location, ratings, modalities, specialties, reviews, pricing.

**Recognized `data-tags` values:**
| Slug            | Full Name                       |
|-----------------|---------------------------------|
| `se`            | Somatic Experiencing            |
| `sensorimotor`  | Sensorimotor Psychotherapy      |
| `emdr`          | EMDR                            |
| `hakomi`        | Hakomi Method                   |
| `ifs`           | Internal Family Systems         |
| `movement`      | Dance/Movement Therapy          |

The `bodywork` **CSS class** (not a tag) controls the "Bodywork Integrated" filter chip.

---

### JavaScript (`app.js`)

- All code runs inside a single IIFE — do not add global variables.
- `applyFilters()` is the central function that reads the active filter chip and search input, then shows/hides `.card` elements by toggling the `hidden` class.
- The search is case-insensitive and matches against `.card`'s full `textContent`.
- The active filter chip is tracked by the `chip--active` CSS class on `.chip` elements.
- Keyboard shortcuts: `/` focuses search; `Escape` blurs it.

**When extending app.js:**
- Keep logic inside the IIFE.
- Re-use `applyFilters()` after any state change rather than duplicating show/hide logic.
- Do not introduce external libraries without a clear reason — vanilla DOM APIs are sufficient for this project's scope.

---

### CSS (`styles.css`)

#### Design tokens (CSS custom properties on `:root`)

| Variable              | Value       | Usage                     |
|-----------------------|-------------|---------------------------|
| `--primary`           | `#7a9e7e`   | Sage green — primary brand|
| `--accent`            | `#c17f5a`   | Clay/rust — accents        |
| `--bodywork`          | `#7c5cbf`   | Purple — bodywork badges   |
| `--bg`                | `#f8f6f1`   | Warm cream — page bg       |
| `--star`              | `#d4af37`   | Gold — star ratings        |
| `--neutral`           | `#6b7280`   | Stone gray — secondary text|

Always use these variables rather than hard-coded hex values.

#### Responsive breakpoints

| Breakpoint   | Target              |
|--------------|---------------------|
| `≤ 768px`    | Tablet — hide nav links, single-column layouts |
| `≤ 560px`    | Mobile — single-column card grid |
| `≤ 480px`    | Small phones — reduced padding/font sizes |

#### CSS class conventions

- Modifier classes follow a `block--modifier` pattern (e.g., `chip--active`, `mod-bodywork`).
- Visibility is controlled by adding/removing the `hidden` class (set to `display: none` globally).
- Transitions are kept short: `0.2s`–`0.25s ease`.

---

## Development Workflow

### Running locally

No build step is required. Open `index.html` in a browser:

```bash
# Option 1: direct file open
open index.html

# Option 2: simple HTTP server (Python)
python3 -m http.server 8080

# Option 3: Node static server
npx serve .
```

### Making changes

1. Edit `index.html`, `app.js`, or `styles.css` directly.
2. Reload the browser to verify changes.
3. Test at all three breakpoints (desktop, tablet ≤768px, mobile ≤480px) using browser DevTools.
4. Verify the filter chips and search box still work correctly after any HTML or JS changes.

### Commit style

This repository uses descriptive, imperative-mood commit messages:

```
Add <therapist name> to directory
Update filter logic for <modality>
Fix responsive layout at 560px breakpoint
```

---

## What to Avoid

- **Do not introduce a framework** (React, Vue, etc.) or bundler (Webpack, Vite) unless explicitly requested — the zero-dependency approach is intentional.
- **Do not hard-code colors** — always use CSS variables.
- **Do not add global JS variables** — keep everything inside the IIFE in `app.js`.
- **Do not duplicate filter/search logic** — extend `applyFilters()` instead.
- **Do not add a backend** — therapist data belongs in `index.html` unless a CMS integration is explicitly scoped.

---

## Testing

There is currently no automated test suite. When making changes:

- Manually verify all filter chips (including "Bodywork Integrated") show the correct subset of cards.
- Verify the search box filters in real time and updates the result counter.
- Verify keyboard shortcuts (`/`, `Escape`) work.
- Check for visual regressions at all three responsive breakpoints.

---

## Git Branch Strategy

- **`master`** — stable production branch.
- **`claude/<session-id>`** — branches created by Claude for AI-assisted changes; open a PR to merge into `master`.

---

## File Reference Quick-Links

| File          | Key sections / line ranges                                      |
|---------------|-----------------------------------------------------------------|
| `index.html`  | Header/nav: 1–40 · Hero: 41–80 · About cards: 81–130 · Filter bar: 131–170 · Therapist cards: 171–640 · Glossary: 641–720 · Footer: 721–751 |
| `app.js`      | Filter chips: 1–45 · Search: 46–70 · Combined `applyFilters`: 71–100 · Scroll + keyboard: 101–116 |
| `styles.css`  | Design tokens: 1–30 · Reset/base: 31–60 · Header: 61–110 · Hero: 111–200 · Cards: 201–420 · Glossary: 421–520 · Footer: 521–560 · Responsive: 561–831 |
