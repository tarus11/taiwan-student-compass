# AGENTS.md — guide for AI-assisted development (Codex and similar)

Read this file before changing anything in the repository.

## Project scope

Taiwan Student Compass is a **static, frontend-only** educational web app for international students in Taiwan. It has eight modules (Arrival Checklist, Mandarin Survival Kit, Getting Around Taiwan, Eat Smart Taiwan, Everyday Essentials, Understanding Taiwan, Discover Taiwan, Digital Lifelines), a My Compass dashboard and global search.

- It is an independent academic project. Never present it as an official NTUST, Ministry of Education or government service.
- Do not add features outside this scope unless they are essential for the existing ones to work.

## Zero-additional-cost requirements (mandatory)

- Hosting: GitHub Pages on a public repository with the default `github.io` domain only.
- **Never add**: a backend server, database, paid or key-based API, paid maps, authentication service, paid text-to-speech, analytics, ads, third-party cookies, external fonts, or any service that needs a credit card or becomes paid after a trial.
- **No runtime AI.** Do not integrate a chatbot or LLM API. AI tools are development assistants only.
- If a requested feature would cost money, implement a local, free alternative instead (localStorage, SVG, Web Speech API, client-side search, external links).
- Do not add scheduled GitHub Actions or paid runners.

## Technical conventions

- React 19 + TypeScript (strict) + Vite + Tailwind CSS 4 + Lucide icons + React Router `HashRouter`.
- Keep `base: './'` in `vite.config.ts` and use `HashRouter`. Together they make the site work under any GitHub Pages sub-path and survive refreshes. Do not switch to `BrowserRouter`.
- Reference files in `public/` with `asset('images/x.webp')` from `src/utils/assets.ts`, never with absolute `/…` paths.
- **Never use `href="#something"` for in-page links** — with hash routing it is treated as a route. Use a button that calls `scrollIntoView`, or a router `Link`.
- Content lives in `src/data/*.ts` as typed records (types in `src/types/content.ts`). Pages and components must not hard-code content that belongs in data files.
- Every content record has a **stable, unique, kebab-case id**. Never rename or reuse an id once published — saved progress refers to ids.
- All persistent state goes through `useProgress()` (`src/hooks/ProgressContext.tsx`). Add new list types to `LIST_KEYS` in `src/utils/progress.ts` and to `knownIds()`; validation, import/export and reset then work automatically.
- Put pure logic in `src/utils` (easy to test); keep components focused on rendering.
- New pages: add a lazy import and route in `src/routes.tsx`, a breadcrumb `PageHeader`, and if it is a module, an entry in `src/data/modules.ts` (navigation, home cards and search use it).
- Avoid new dependencies. Prefer plain CSS/Tailwind and small local utilities. Justify any new package in the pull request.

## Coding standards

- TypeScript strict mode; no `any` unless unavoidable and commented.
- Accessibility (WCAG 2.2 AA target): semantic HTML, one `h1` per page, logical headings, labels on every control, `aria-label` on icon-only buttons (include the visible text in the name if there is any), `aria-pressed` for toggle buttons, visible focus, 44 px touch targets (`min-h-11`, `.icon-btn`), and no information conveyed by colour alone.
- Announce significant changes (saved, completed, reset) with `useAnnounce()`.
- Use the colour tokens in `src/styles/index.css`. For text or buttons use `sage-ink` and `terracotta-ink`, **not** raw `sage` or `terracotta` (they fail contrast). Run `npm run contrast` after colour changes.
- Dark mode works by redefining tokens under `:root.dark`, so components rarely need `dark:` classes. Use **surface** tokens for backgrounds (`bg-page`, `bg-paper`, `bg-lime-50`, `bg-tint`, `bg-forest`, `bg-accent`, `bg-blush`) and text tokens for text (`text-charcoal`, `text-muted`, `text-jade`, `text-sage-ink`). `text-ivory` and `text-lime` are only for text on `bg-forest` or photos. Never hard-code hex colours in components or SVGs; use `fill-*`/`stroke-*` token classes. Check new screens in both themes.
- External links: use `<ExternalLink>` (adds `rel="noopener noreferrer"` and only allows `https://`). Never render user or imported content as HTML (`dangerouslySetInnerHTML` is not allowed).
- Images: WebP, ≤ 1200 px wide, explicit `width`/`height`, lazy-loaded unless above the fold, meaningful `alt` (or `alt=""` if decorative). Use the `<Photo>` component.
- Respect `prefers-reduced-motion`; keep animation minimal.

## Testing expectations

Before every commit run:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

and, for UI or routing changes, `npm run test:e2e` (requires `npx playwright install chromium` once).

- Add or update tests for any logic change (`tests/unit`). Component tests render the real `<App />` at a hash route.
- `tests/unit/data-integrity.test.ts` enforces unique ids, valid links, credited images and minimum content counts — keep it passing.
- Never skip, weaken or delete a failing test just to get a green build. Fix the cause or document why it cannot be run in `docs/QA_REPORT.md`.
- Do not claim Lighthouse scores, deployment URLs or test results that were not actually produced.

## Content verification rules

- **Never invent** facts, prices, schedules, URLs, phone numbers, administrative requirements or verification dates.
- Prefer official Taiwanese government, university, transport and tourism sources.
- Every factual or changeable statement should link to a `SourceLink` (organisation, URL, description, `verified` date). Set `verified` **only** after confirming the link responds, and use the real date. Update `LAST_LINK_CHECK` in `src/data/sources.ts` when re-checking.
- Distinguish general guidance from nationality-, visa- or university-specific rules (use the `varies` field on arrival tasks and the `rule`/`common`/`context` labels in culture content).
- Do not state fares, timetables or opening hours — link to the operator instead.
- Dietary content must never claim a dish is safe, halal, vegan or allergen-free.
- Mandarin: Traditional Chinese characters, Taiwanese vocabulary (捷運, 公車, 悠遊卡…), Hanyu Pinyin with tone marks.
- Unverified or uncertain information goes into `CONTENT_REVIEW.md`, not onto the site as fact.
- Images: only original, public-domain or openly licensed images with a recorded source. Add every image to `src/data/imageCredits.ts` and `IMAGE_CREDITS.md`. Never present AI-generated images as photographs of real places.

## Instructions for future sessions

1. Read `README.md`, this file and `CONTENT_REVIEW.md` first.
2. Run `npm ci` and `npm run check` to confirm a green baseline before changing anything.
3. Make small, focused changes; keep the file structure.
4. Update documentation (README, CONTENT_REVIEW, QA_REPORT) when behaviour or content changes.
5. Report honestly what was changed, what was tested and what remains unverified.
