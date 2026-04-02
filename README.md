# Math Atlas

A calm, beginner-first educational web app built with Next.js App Router to help complete beginners build intuition for calculus and linear algebra.

## What this project includes

- A static-export-ready Next.js App Router site
- Typed curriculum architecture for 18 authored lessons across foundations, calculus, linear algebra, and bridge topics
- Reusable lesson blocks for intuition, visuals, interactives, real-life examples, formal peeks, confusions, recaps, and gentle checks
- SVG-based interactive explorations and optional mini-checks
- Responsive, accessible UI with keyboard-friendly controls and reduced-motion support

## Main routes

- `/` landing page
- `/how-to-use` how the site works
- `/roadmap` concept map and learner pathways
- `/glossary` plain-English glossary
- `/learn/foundations`
- `/learn/calculus`
- `/learn/linear-algebra`
- `/connections`
- Dynamic lesson pages under `/learn/[track]/[lesson]` and `/connections/[lesson]`

## Tech choices

- Next.js `16.2.2`
- React `19.2.0`
- TypeScript
- App Router with static export via `output: "export"`
- Custom CSS variables plus CSS Modules
- Client components only where interaction is needed
- Vitest + Testing Library for lightweight tests

## Getting started

Install dependencies:

```bash
npm install
```

Run the local dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and static export

Create the production build and exported static site:

```bash
npm run build
```

Because the app uses Next.js static export mode, the generated static site is written to `out/` after the build completes.

## Testing

Run the test suite:

```bash
npm run test
```

Run a strict type check:

```bash
npm run typecheck
```

## Project structure

```text
src/
  app/                  App Router pages
  components/           Layout, lesson, roadmap, glossary, and interactive UI
  content/              Typed curriculum, glossary, roadmap, and track content
  lib/                  Content access, validation, and hooks
  tests/                Vitest coverage for content and UI behavior
```

## Extending the curriculum

The easiest way to add a new lesson is:

1. Add the lesson entry in the relevant `src/content/tracks/*.ts` file.
2. Link it from `prerequisites` and `nextLessons`.
3. Add or update glossary terms in `src/content/glossary.ts` if new vocabulary is introduced.
4. Add a roadmap node in `src/content/roadmap.ts` if it should appear in the concept map.
5. Re-run `npm run test` and `npm run build`.

## Accessibility notes

- Native form controls power the interactive inputs
- Disclosures use semantic `<details>` / `<summary>`
- Reduced-motion preferences are respected
- Focus styles and skip links are included

