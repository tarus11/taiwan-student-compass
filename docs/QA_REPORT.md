# Quality assurance report

**Date of runs:** 2026-12-07 · **Environment:** Linux, Node 25.9.0 / npm 11.12.1 locally (CI uses Node 24 from `.nvmrc`), Chromium headless shell (Playwright 1.65), Lighthouse 12.8.2.

All results below were produced by actually running the commands listed. Nothing is estimated.

## 1. Summary

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | ✅ 0 errors, 0 warnings |
| Type check | `npm run typecheck` | ✅ 0 errors (app, tooling and test projects) |
| Unit + component tests | `npm test` | ✅ **163 / 163 passed** in 9 files (76 at first release, run three consecutive times; +1 theme-toggle test, +2 store/dish photo tests, +1 transport photo test, +1 transport explainer test, +1 explainer data check, +1 payment UI test, +1 payment data check, +1 flashcard audio test, +1 food guides test, +1 night market data check, +1 culture/holiday test, +1 holiday data check, +1 culture photo check, +25 number converter tests, +3 character/number data checks, +2 character index and numbers tests, +5 date and calendar tests, +2 rules data checks, +1 Rules tab test, +1 late-loading voice test, +2 character search tests, +1 search-to-character test, +7 listening game logic and score-saving tests, +2 full listening game runs, +4 character recognition logic tests, +2 recognition runs (both directions, number keys), +6 dictionary data and search tests, +1 dictionary view test, +1 dictionary-in-site-search test, +1 Save as PDF report test, +1 every-dish-has-a-photo check, +1 emergency card test, +5 market character and price tests on 2026-12-24) |
| Production build | `npm run build` | ✅ built in < 1 s |
| End-to-end tests | `npm run test:e2e` | ✅ **38 / 38 passed** (19 desktop + 19 mobile), 2 skipped by design (optional screenshot capture) |
| GitHub Pages sub-path | e2e suite serves `dist/` at `/taiwan-student-compass/` | ✅ all routes, images and refreshes work |
| Colour contrast | `npm run contrast` | ✅ all text/control pairs ≥ 4.5:1 |
| Lighthouse | see §5 | Accessibility 96–100, Best Practices 100, SEO 100, CLS 0 on every run |

## 2. Unit and component tests (Vitest + React Testing Library)

| File | Tests | Covers |
|---|---|---|
| `progress.test.ts` | 8 | First-time empty state, bookmark toggling, no duplicates, percentages, export → import round trip, invalid JSON / wrong app / bad shapes / impossible quiz scores rejected, unknown and malformed ids dropped, corrupt stored data falls back safely, returning-user load |
| `logic.test.ts` | 14 | Arrival progress (overall, stage, essential), next-task choice, recommended next step, flashcard wrap-around and clamping, shuffle keeps all cards, quiz scoring, dietary card generation (order, allergy sentence, empty selection), toneless Pinyin and Chinese matching, speech unsupported fallback, zh-TW voice preference |
| `filters-search.test.ts` | 15 | Phrase search (English / Chinese / Pinyin) combined with category and favourites, food avoid/include/dietary filters, destination region × interest × duration and list filters, store service filter, resource category/bookmark filter, global search: empty query, grouped results, no results, every result links to a real route |
| `data-integrity.test.ts` | 19 | Content counts meet scope, unique ids in every collection, every quiz has a valid recommended answer, service guides reference existing phrases, all links `https://` with ISO dates, every image exists on disk and is credited, phrases contain Chinese and Pinyin |
| `app.test.tsx` | 58 | Direct rendering of all 14 routes + 404, 8 module cards on Home, responsive mobile menu, checklist check → progress → persistence after remount → reset cancelled → reset confirmed, stage filter, favourite phrase persistence, speech fallback notice, flashcard next/previous, enlarged mode, full Culture Challenge run with exact score (6/12), saved best score and restart, bucket list + visited persistence and progress, map pin selection, dietary card generation + persistence, service finder, transport recommender + comparison, resource bookmark appearing in My Compass with the correct deep link, first-time empty states, invalid import rejected without changing data, valid import after confirmation, reset-all after confirmation, global search navigation and no-results message, light/dark theme toggle (state, persistence, independence from progress), dish cards show a described photo with the Chinese name (and the tile when there is no photo), store cards show a storefront photo, the selected transport guide shows its photo, the “explained” section follows the selected transport option, each guide shows its ways to pay, the character index (context labels, search, stroke-order dialog), the number converter, practice feedback and weekday calendar, the Rules tab (with its Strokes dialog), search results that open the Characters tab at the right card, and full listening game runs (Beat your best with a saved best score; Pass the phone with two players and a winner) |
| `recognition.test.ts` | 5 | Recognition rounds: every character of a category once, four distinct options with the answer, options from the same category, 20 mixed characters for All, unique meanings and characters so each question has one answer |
| `dictionary.test.ts` | 6 | Dictionary files: over 9,000 Traditional characters including every indexed one, licence and date, tone-marked Pinyin; search by English, Pinyin with marks, numbers, “v” or none, Traditional and Simplified; a typed word broken into its characters; word search by English and spaced or unspaced Pinyin |
| `listening.test.ts` | 8 | Listening game word sets (unique, no numerals), answer grids, repeat avoidance and missed-word review, ranking and ties, best-score merging, validation of saved scores and older saves without them |
| `numbers.test.ts` | 30 | Chinese number writing from 0 to 99,999 (十 for 10–19, 零 for gaps, 兩 before 千 and 萬), Pinyin output, out-of-range input, parsing typed answers, practice ranges, months, days of the month, spoken and written dates, impossible dates, month lengths, weekdays and Minguo years |

Edge cases covered: empty search results, missing stored data, invalid/corrupt stored data, unsupported speech synthesis (jsdom has none), invalid imported files, duplicate bookmark attempts (`addToList`, id de-duplication), missing images (the `Photo` component swaps in an illustrated fallback on error; image presence is enforced by the data-integrity test).

Test configuration note: full user-flow tests render the whole app in jsdom, so the per-test timeout is 15 s and React Testing Library’s async wait is 5 s. With the defaults (5 s / 1 s) one random routing test occasionally timed out while a lazy page compiled for the first time. No assertion was weakened.

## 3. End-to-end tests (Playwright, Chromium)

Run against the **production build** served under `/taiwan-student-compass/` by `scripts/serve-subpath.mjs`, on two projects: *desktop* (1366 × 900) and *mobile* (Pixel 7 emulation).

| Test | Desktop | Mobile |
|---|---|---|
| 11 routes load with the correct `h1`, **no console errors, no failed requests, no horizontal overflow** | ✅ | ✅ |
| Direct link survives a page refresh (`#/live/food`) | ✅ | ✅ |
| Every destination (21), dish and drink (27), store (13) and culture and holiday (23) photo loads under the sub-path (lazy images scrolled in) | ✅ | ✅ |
| Each of the 8 transport guides shows a photo that loads | ✅ | ✅ |
| Checklist progress persists after reload; Space key toggles the checkbox | ✅ | ✅ |
| Navigation: desktop dropdown / mobile menu | ✅ | ✅ |
| Global search opens with `/`, finds `捷運`, navigates to the phrase | ✅ | ✅ |

### Defects found and fixed during QA

| Defect | Found by | Fix |
|---|---|---|
| 158 px horizontal scroll on Getting Around Taiwan (mobile): the MRT diagram’s min-width stretched its grid column | e2e overflow check | `min-w-0` on grid children so the diagram scrolls inside its own box |
| Toast pill partly visible at the bottom of the screen when idle | screenshot review | Hidden with `opacity`/`visibility` and a larger off-screen offset |
| Wordmark wrapped onto three lines on phones | screenshot review | Smaller title on small screens; tagline hidden below `sm` |
| Map pins covered the “Matsu/Kinmen (inset)” labels | screenshot review | Labels moved below the pins |
| Cumulative Layout Shift 0.559 on Arrival Checklist: the footer jumped when the lazy page replaced the short loading placeholder | Lighthouse | Loading placeholder now fills the viewport → CLS 0 |
| Home LCP 5.3 s on mobile | Lighthouse | 960 px hero (`srcset`) for phones; desktop hero recompressed → 3.6 s |
| Search button and logo link names did not contain their visible text | Lighthouse (`label-content-name-mismatch`) | Accessible names now come from visible text |
| “Explore the Student Guide” used `href="#modules"`, which the hash router would treat as a route | code review | Replaced with a scrolling button |
| Adding the theme button pushed the mobile header 12 px past the screen edge | e2e overflow check (all 11 mobile route tests failed) | Tighter header spacing; title may wrap to two lines on phones; checked at 320, 360, 412 and 640 px with zero overflow |
| Lint: state reset inside effects (3×) | ESLint (react-hooks) | Switched to the recommended “adjust state during render” pattern |

## 4. Accessibility observations

- Semantic landmarks (`header`, `nav` ×2 with labels, `main`, `footer`), a skip link, one `h1` per page and ordered headings.
- All icon-only buttons have accessible names; toggle buttons expose `aria-pressed`; disclosure buttons expose `aria-expanded`; progress bars use `role="progressbar"` with value text.
- Significant changes (task completed, saved, imported, reset, quiz feedback) are announced through a polite live region, with a matching visual toast.
- Modals trap focus, close with Escape and return focus to the opener.
- Culture Challenge results use icons **and** text (“Recommended” / “Not quite”), not colour alone.
- `prefers-reduced-motion` disables animations and smooth scrolling.
- Traditional Chinese text is marked `lang="zh-Hant"` and uses a Traditional Chinese font stack.
- Touch targets: buttons and chips are at least 44 px or 36 px high with spacing.

**Contrast (`npm run contrast`):** body text 12.41:1, secondary text 5.68–6.20:1, links/Pinyin 5.77–5.87:1, eyebrow labels 4.99:1, accent button 5.44:1. The brief’s original sage (#478571, 3.96:1) and terracotta (#CB714B, 3.21:1) fail AA for normal text on ivory, so darker “ink” shades (#35685A, #A4532F) are used for text and buttons; the originals are used only for accents and large text. Dark theme (raised on 2026-12-09 after feedback that guide text was hard to read): body text 13.49:1 on cards, secondary text 9.14:1, headings 11.55:1, labels 9.17:1; the card surface was also lightened so panels stand out from the page.

**Dark mode contrast (`npm run contrast`):** body text 13.14–14.65:1, secondary text 5.84–8.66:1, headings 12.25–13.65:1, links/Pinyin 7.91–9.68:1, eyebrow and warning labels 7.32–8.94:1, primary button 9.13:1, accent button 5.44:1. Every checked pair passes AA. Dark mode was reviewed with screenshots of nine pages (desktop and mobile), the map and the MRT diagram. The Lighthouse runs in §5 used light mode.

**Known accessibility limitation:** Lighthouse flags `target-size` on Discover Taiwan because several northern map pins (Taipei area) overlap. WCAG 2.2 SC 2.5.8 allows this when an equivalent control exists: the **List view** on the same page provides every destination with full-size buttons, and keyboard users can tab through the pins. A future improvement would be clustering or a zoomed northern inset.

## 5. Lighthouse (v12.8.2, production build served under the Pages sub-path)

Mobile runs use Lighthouse’s default simulated slow-4G throttling and a mid-range phone CPU; desktop runs use `--preset=desktop`.

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS | Audits below 0.9 |
|---|---|---|---|---|---|---|---|---|---|
| Home — desktop | 97 | 100 | 100 | 100 | 0.6 s | 1.3 s | 0 ms | 0 | — |
| Home — mobile | 83 | 100 | 100 | 100 | 3.0 s | 3.6 s | 100 ms | 0 | — |
| Arrival Checklist — mobile | 75 | 100 | 100 | 100 | 3.6 s | 4.1 s | 220 ms | 0 | — |
| Mandarin — mobile | 80 | 100 | 100 | 100 | 3.5 s | 3.9 s | 90 ms | 0 | — |
| Getting Around — mobile | 76 | 100 | 100 | 100 | 3.5 s | 4.6 s | 90 ms | 0 | — |
| Taiwanese Food — mobile | 81 | 100 | 100 | 100 | 3.4 s | 3.8 s | 100 ms | 0 | — |
| Discover — desktop | 99 | 96 | 100 | 100 | 0.7 s | 0.8 s | 0 ms | 0 | target-size |
| Discover — mobile | 80 | 96 | 100 | 100 | 3.5 s | 3.9 s | 90 ms | 0 | target-size |
| My Compass — mobile | 80 | 100 | 100 | 100 | 3.5 s | 3.9 s | 100 ms | 0 | — |

**After adding store, dish and transport photos (2026-12-08):**

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS | Audits below 0.9 |
|---|---|---|---|---|---|---|---|---|---|
| Taiwanese Food — mobile | 79 | 100 | 100 | 100 | 3.4 s | 4.2 s | 70 ms | 0 | — |
| Taiwanese Food — desktop | 98 | 100 | 100 | 100 | 0.7 s | 1.0 s | 0 ms | 0 | — |
| Everyday Essentials — mobile | 77 | 100 | 100 | 100 | 3.4 s | 4.4 s | 80 ms | 0 | — |
| Everyday Essentials — desktop | 98 | 100 | 100 | 100 | 0.7 s | 1.1 s | 0 ms | 0 | — |
| Getting Around — mobile (with transport photos) | 75 | 100 | 100 | 100 | 3.5 s | 4.9 s | 60 ms | 0 | — |
| Getting Around — desktop (with transport photos) | 98 | 100 | 100 | 100 | 0.8 s | 1.0 s | 10 ms | 0 | — |

Photos are lazy-loaded with reserved dimensions, so they cause no layout shift. Taiwanese Food mobile moved from 81 to 79 and Getting Around mobile from 76 to 75, both within normal run-to-run variation.

Scores were measured on a local server; GitHub Pages adds compression and a CDN, so live numbers may differ. Re-measure on the deployed URL before the presentation.

**Bundle (production build):** main JS 383.9 kB (123.7 kB gzip), CSS 47.6 kB (8.9 kB gzip). Every page is a separate lazily-loaded chunk (largest: Getting Around Taiwan, 18.0 kB / 5.7 kB gzip). Photographs total about 9.0 MB on disk (103 WebP files: 28 place photos averaging ≈ 150 kB, including a phone-sized hero copy, 39 store, dish and drink card photos averaging ≈ 50 kB, 5 night-market photos and 23 culture-guide and holiday photos averaging ≈ 70 kB, and 8 transport photos averaging ≈ 140 kB) and are lazy-loaded except the hero.

**Mobile performance limitation:** The main bundle contains React, the router, the home page and the content needed to validate saved progress on start-up. Mobile Performance is therefore 75–83 under simulated slow 4G. Possible future optimisations: validate stored ids lazily so content files leave the main chunk, and pre-render the home page.

## 6. Assessment criteria → evidence

| Criterion | Implemented features | Test evidence |
|---|---|---|
| **Functional Completeness** | 8 modules, My Compass, global search, import/export, print, reset | 35 component tests exercise every module; all 14 routes render; e2e on desktop and mobile |
| **Ease of Use** | Journey-based navigation, breadcrumbs, search shortcut with grouped results and deep links, empty states, clear labels | Navigation, search and empty-state tests; mobile menu test; no-overflow checks |
| **Interface and Visual Design** | Jade/terracotta design system, editorial typography, 29 licensed Taiwan photos, original SVG logo, map and diagrams | Screenshot review on desktop and mobile; contrast check; Lighthouse Best Practices 100 |
| **Creativity and Innovation** | Show-to-staff mode, dietary card generator, scenario quiz with cultural context, accessible SVG map, personal dashboard with next-step recommendation | Quiz, dietary card, map and dashboard tests |
| **Practicality and Application Value** | Actionable tasks with official sources, ordering phrases, service finder, transport recommender, verified resource directory | Data-integrity tests (links, ids); link-check log in CONTENT_REVIEW.md |
| **System Stability and Performance** | Static build, hash routing, validated storage, graceful fallbacks (storage, speech, images), code splitting | Persistence and corrupt-data tests; refresh and sub-path e2e tests; Lighthouse CLS 0, A11y 96–100 |

## 7. Tests not executed / limitations

- **Real GitHub Pages deployment:** see docs/DEPLOYMENT.md; the e2e suite simulates the sub-path locally. Re-check on the live URL after each deploy.
- **Real mobile devices and Safari/Firefox** were not tested; Playwright covered Chromium desktop and Pixel 7 emulation only.
- **Screen-reader testing** (NVDA, VoiceOver) was not performed; accessibility was checked with automated tools and code review.
- **Text-to-speech audio** cannot be tested headlessly (jsdom and headless Chromium have no voices); the unsupported-speech fallback path is tested.
- **Printing** was checked through the print stylesheet only, not on paper.
- **Content accuracy** depends on the review status in CONTENT_REVIEW.md; Mandarin needs a native-speaker review.
