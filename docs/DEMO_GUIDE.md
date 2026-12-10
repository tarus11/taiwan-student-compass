# 10-minute demonstration guide

A presentation script that shows evidence for each assessment criterion. Times are cumulative.

## Before you start (5 minutes before)

- Open the live site in a desktop browser (Chrome or Edge recommended for Mandarin audio) and on a phone, or use browser DevTools device mode.
- **Start from a clean state:** My Compass → *Reset all progress* (or use a private window) so the audience sees real first-time behaviour. Then tick 3–4 checklist tasks so later screens have data.
- Check the speakers if you plan to play audio.
- Keep `docs/QA_REPORT.md` open in another tab for the stability section.

## Script

### 0:00 – 1:00 · The problem and the idea
- Home page hero: “Make Taiwan feel like home.” Explain the target audience (new international students, initial context NTUST) and the gap: information is scattered, in Chinese, and not designed for learning.
- Point out: independent student project, zero running cost, no accounts, no tracking.

### 1:00 – 2:00 · Information architecture — *Ease of Use, Interface & Visual Design*
- Scroll the home page: journey (Arrive → Living → Explore → Thrive), eight module cards, featured tools, destinations.
- Open the **Arrive** menu to show grouping; press **/** to open global search, type `easycard` and show grouped results (tasks, phrases, transport). Click a result — it scrolls to and highlights the item.

### 2:00 – 3:15 · Arrival Checklist — *Functional Completeness, Practicality*
- Expand “Apply for your ARC”: actionable steps, “Varies by person” flag, official sources with link-check dates (information literacy).
- Tick a task: the overall, stage and essential progress bars update and a screen-reader announcement appears as a toast.
- Filter to *First week* and *Still to do*. Click **Print checklist** to show the print preview, then cancel.

### 3:15 – 4:30 · Mandarin Survival Kit — *Creativity, Practicality*
- Search `nali` (no tone marks) → finds 捷運站在哪裡？. Play audio (Web Speech, free).
- Press **Enlarge**: the full-screen “show to staff” mode for use at a counter.
- Switch to **Flashcards**: flip, *I know this one*, shuffle. Learned count updates.
- Optional class activity: **Listening game → Pass the phone** with two volunteers (10 words each) to show immediate feedback and friendly competition.

### 4:30 – 5:30 · Taiwanese Food — *Practicality, responsible design*
- Build a dietary card: *I am vegetarian* + *Peanut allergy* → Chinese card with an allergy cross-contact sentence. Show full screen.
- Point to the warning: typical ingredients ≠ verified ingredients.
- Click **Night markets & street food** → *Show street food in the food guide* to filter the dishes; show a market card with its official source.
- In **Ordering basics**, play 半糖 / 少冰 to show how to order a drink.

### 5:30 – 6:30 · Getting Around + Everyday Essentials
- Transport finder: *Trip to the east coast* → Taiwan Railway recommended. Compare MRT / YouBike / Taxi.
- Essentials: *Print or photocopy something* → where to go, steps and phrases.

### 6:30 – 7:45 · Understanding Taiwan — *scenario-based learning, immediate feedback*
- Show the labels *Official rule / Common practice / Depends on context* (avoiding stereotypes).
- Scroll to **Festivals & public holidays** and click *Public days off only*: lunar festivals are marked as changing yearly, with a link to the official calendar.
- Play two Culture Challenge scenarios, one wrong on purpose, to show the explanatory feedback and cultural context. Mention best-score saving.

### 7:45 – 8:45 · Discover Taiwan and My Compass — *self-directed learning, personalisation*
- Discover: filter *Eastern Taiwan*, select a map pin, open the full profile (licensed photo, official link, “before you go” notice). Add to bucket list, mark another as visited.
- Open **My Compass**: real progress from the session, recommended next step, bookmarks. Click **Export progress** to show the JSON backup.

### 8:45 – 9:30 · Stability and performance — *System Stability & Performance*
- Resize to mobile (or show the phone): hamburger menu, no horizontal scrolling.
- Refresh a deep link (e.g. `#/live/food`) to show that it does not 404 on GitHub Pages.
- Summarise the evidence from `docs/QA_REPORT.md`: test counts, end-to-end tests at the Pages sub-path, Lighthouse results, zero-cost architecture.

### 9:30 – 10:00 · Reflection
- AI-assisted development (vibe coding) with human verification: link checks, licence register, content review register, and honest known limitations.
- Next steps: native-speaker review, more universities via the data files, user testing with incoming students.

## Criterion → where to show it

| Criterion | Evidence in the demo |
|---|---|
| Functional Completeness | All eight modules + My Compass + search exercised live |
| Ease of Use | Journey-based navigation, search shortcut, breadcrumbs, mobile menu, empty states |
| Interface & Visual Design | Editorial layout, Taiwan photography, consistent jade/terracotta system, typographic food tiles |
| Creativity & Innovation | Show-to-staff mode, dietary card generator, scenario quiz, accessible SVG map, progress dashboard |
| Practicality & Application Value | Real tasks (ARC, EasyCard, printing, ordering), official links, printable checklist |
| System Stability & Performance | Deep-link refresh, persistence after reload, QA report numbers, zero-cost static hosting |

## If something goes wrong

- **No audio:** say that the browser has no Mandarin voice, and point to the text fallback notice — this is intentional graceful degradation.
- **Network problems:** pages already opened in this session keep working without a connection (other pages and external links need one). Open every module once before presenting.
- **Progress missing:** you may be in a different browser profile. Use *Import progress* with a JSON file exported earlier.
