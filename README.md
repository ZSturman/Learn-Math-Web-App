# Math Atlas

**[Open Math Atlas](https://zsturman.github.io/Learn-Math-Web-App/)** — free, runs in your browser, no account or tracking.



A calm, visual curriculum that helps beginners build intuition for calculus and linear algebra.

![Actual production vector exploration after boundary repairs](docs/images/functional-vector-sum.jpg)

## Current state

**Functional static curriculum prototype; production acceptance pending.** The full USER-selected audit on 2026-10-07 exercised interactive controls on all 18 lesson routes (17 distinct exploration types), a complete introductory lesson, correct/incorrect quiz feedback, glossary search and roadmap filtering. Saved step links, modal keyboard behavior, empty-search feedback, diagram bounds and production startup were repaired and retested.

Ten tests, TypeScript and the normal static export pass. Actual production navigation and 28 exported HTML routes were checked. Physical Safari, screen-reader/touch acceptance and expert review of all curriculum/quiz mathematics remain unverified. Desktop viewport checks are not device passes. See [exact results](docs/FUNCTIONAL_AUDIT.md).

## What it includes

- Foundations, calculus, linear algebra and connection lessons with intuition, visual explanations, optional examples/notation, confusions and recaps.
- Sliders, scenario buttons and dropdowns for functions, graphs, vectors, slope, accumulation, growth, optimization, transformations and dynamics.
- Optional gentle checks with supportive correct/incorrect feedback.
- A four-path roadmap and 15-term glossary with text search and linked lessons.
- Keyboard lesson navigation, a resources drawer and reduced-motion support.

There are no accounts, server database, imports/exports, synchronized history or native Mac/iOS/Tauri/Electron targets. Lesson steps are encoded in bookmarkable URL hashes. Exploration settings, quiz answers and completion are temporary and reset on navigation/reload; persistent learner progress is not implemented.

## Quick start

Requires Node.js 20.9 or newer and npm. No API key or backend is required.

```sh
npm ci --no-audit --no-fund
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Start the recommended path, open Foundations, use Next/Back or arrow keys through a lesson, try its controls, and Finish. Search the glossary or select a roadmap path to learn nonlinearly.

## Production export and local preview

```sh
npm run build
npm run start
```

The build writes a static website to `out/`. Start serves it at `http://127.0.0.1:3000` using Node built-ins, with no new runtime dependency. Next's own `next start` cannot serve `output: "export"`; the start script was corrected accordingly.

```sh
npm run start -- --hostname 127.0.0.1 --port 4399
```

Use this alternate port if 3000 is occupied. The server refuses missing exports with a build instruction. It serves HTML/assets, handles HEAD, returns the site's custom 404 and rejects non-read requests or paths outside the export. For deployment, publish `out/` to a static host with directory-index routing and a 404 page; hosting deployment was not performed.

The build uses Next's Google-font integration. The audited build succeeded with existing dependencies; a clean install/offline build was not verified.

## Architecture and development

Next.js 16 App Router / React 19 / TypeScript produce static HTML with client components where interaction is needed. Typed content under `src/content/` feeds shared lesson blocks, glossary and roadmap; no backend communication is required.

```sh
npm run test
npm run typecheck
```

Expect 10 targeted curriculum/UI/hydration/diagram checks. They cover observed regressions and contracts, not comprehensive mathematical or accessibility certification.

To extend the curriculum, add a typed lesson to `src/content/tracks/`, link prerequisites and next lessons, add glossary terms and roadmap nodes, then run the validator/tests and inspect the exported flow. Rendering is in `src/components/`; routes are under `src/app/`.

## Next work

Planned: a review of a complete beginner learning path and of quiz feedback on a physical iPhone, a decision on whether learner progress should persist, and broader real-browser, screen-reader, reduced-motion and diagram tests. See [next steps](docs/NEXT_STEPS.md).
