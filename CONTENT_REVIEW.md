# Content review register

Last review: **2026-12-07**. Re-run the checks below at least once per semester and before any presentation or wider release.

## How content was checked

| Check | Method | Result |
|---|---|---|
| Official links | Every URL was requested with `curl -L` and its final HTTP status recorded. Links that returned **200** carry `verified: '2026-12-07'` and show “Link checked 2026-12-07” on the site. | 90 candidate URLs checked in one batch, plus follow-up checks of individual redirects and timeouts; see table below for exceptions. |
| English availability | For resources marked “English available”, the English page was fetched and its `<html lang>` / title inspected. | Confirmed for NIA, BOCA, Study in Taiwan, CWA, THSR, Taiwan Railway, Taipei Metro, Taiwan Tourism Administration, NTUST and NTUST OIA. EasyCard’s `/en/` page declares `lang="zh-TW"`, so EasyCard is shown as “English: not confirmed”. |
| Key administrative facts | Web search of official and university sources (see below). | Wording adjusted to avoid stating disputed specifics. |
| Image licences | Read from Wikimedia Commons metadata; each image reviewed visually. | See IMAGE_CREDITS.md. |
| Automated integrity | `tests/unit/data-integrity.test.ts` checks unique ids, `https://` links, ISO dates, image files and credits. | Passing. |

## Verified information

- **Foreigners in Taiwan hotline is 1990.** The National Immigration Agency notice (https://www.immigration.gov.tw/5475/5478/6928/6940/204896/204917/, page title “Foreigners In Taiwan Hotline: 1990”) states the number changed from 0800-024-111, which was discontinued from 1 July 2022. Older third-party pages still show the old number — do not use it.
- **Emergency numbers 110 (police) and 119 (fire/ambulance)** are standard national numbers.
- **Carrefour Taiwan rebrand.** `https://www.carrefour.com.tw/` now redirects to `https://www.uni-prosperity.com.tw/` titled “萬家福｜PROSPERiTY PLAZA”. The store profile describes the chain as “Carrefour / PROSPERiTY PLAZA” and notes that stores may carry either name.
- **NTUST services.** Official URLs were confirmed by fetching pages and reading titles: student information system `i.ntust.edu.tw` (“臺灣科技大學校務資訊系統入口網”), Moodle `moodle2.ntust.edu.tw` (“臺灣科技大學Moodle教學平台”), OIA `oia.ntust.edu.tw`, and the Library at `library.ntust.edu.tw` (linked from the NTUST homepage; `www.lib.ntust.edu.tw` did not respond).

## Information deliberately kept general (needs human confirmation per student)

| Topic | What the site says | Why it is general | Sources |
|---|---|---|---|
| ARC application deadline | Students on a resident visa usually need an ARC; there is a deadline counted from arrival or visa date; confirm it with NIA or the international office and do not wait. | Search results conflict: several university pages state **15 days**, while National Taiwan University and NTNU pages state **30 days**. The NIA rule should be read directly and the site updated with a cited figure. | NIA; NTU OIA ARC page; KMU, NTOU, NCKU OIA pages (found 2026-12-07) |
| NHI eligibility | Foreign students with an ARC generally join NHI after a qualifying residence period (commonly six months); use student or private insurance until then. | Universities describe the counting rules differently (start date, trips abroad). A news report mentions a possible policy change to the waiting period; it was not confirmed. | Study in Taiwan, NHI Administration, NTU/NCCU/NCHU pages |
| Visa types | Depends on nationality and programme; follow BOCA rules. | Requirements vary by nationality. | BOCA |
| Telecom and bank requirements | Shops and banks set their own document requirements. | Varies by provider and changes often. | — |
| Taipei garbage bags | Taipei requires official city garbage bags for general waste. | Well-established Taipei policy; other cities differ. | Taipei Department of Environmental Protection |
| Taipei MRT eating/drinking rule | Eating, drinking and chewing gum are prohibited in the paid area and on trains; fines can apply. | Long-standing rule; exact fines are not stated. | Taipei Metro |
| Taroko National Park access | Parts were damaged in the April 2024 earthquake and access has been restricted; check current status. | Reopening status changes. | Taroko National Park |

## Unverified or excluded information

| Item | Status | Action needed |
|---|---|---|
| **Bus+ app** | Its website (`busplus.com.tw`) did not respond, so no official link could be verified. **Removed** from the Digital Lifelines directory; it is mentioned only by name as an example app in the bus guide. | Add back with an official link once verified. |
| Hi-Life website | Returned HTTP 403 to the automated check (bot blocking). Shown with “Link not yet verified”. | Open manually in a browser and set `verified` if it works. |
| NHI Administration website | HTTP 403 to automated check. Shown as not yet verified. | Same as above. |
| Watsons Taiwan, momo shop, Uber Taiwan, Taiwan Taxi | Blocked or did not respond to automated checks. Watsons appears only by name; the others are not linked. | Verify manually before adding links. |
| App platform availability (iOS/Android) | Based on the services’ public presence; not checked in app stores. | Optional: confirm in app stores. |
| Mandarin phrases (67) and dietary card sentences | Written in Taiwanese Mandarin usage with Traditional characters and dictionary-tone Pinyin. Not yet reviewed by a native speaker. | Ask a native Taiwanese Mandarin speaker (e.g. a classmate or the language centre) to review `src/data/phrases.ts` and `DIETARY_OPTIONS` in `src/data/food.ts`. |
| Transport payment methods | Checked on 2026-12-09. **Official:** Taipei Metro bank-card FAQ (contactless cards and phone wallets at gates); THSR ticket-machine and online-booking pages (cards, phone wallets, cash; convenience stores cash only; regular EasyCard not accepted, only co-branded cards for non-reserved seats); YouBike Taipei fees page (one-time rentals by credit card only, with a deposit). **News reports:** Taipei Times 31 Dec 2025 (bus QR payment; buses take no bank cards or phone wallets); Focus Taiwan 8 Sep 2026 (Taiwan Railway card and mobile payment for fare adjustments). **General guidance, not from an official source:** buses take exact coins with no change; many Taipei taxis have EasyCard readers and some take cards; Airport MRT bank-card gates are being rolled out (reports disagree on how far). Items not confirmed are shown as “Check first”. | Re-check every operator page before presentations — payment options changed several times in 2026. |
| Transport “explained” tables | Each transport option now has its own comparison table (e.g. EasyCard vs iPASS vs single tickets, taxi vs ride-hailing vs bus/MRT, Airport MRT vs taxi vs HSR). They use relative terms only (“Lowest”, “Higher”) and repeat what the guides already say; no fares or times. “Taxi queue at arrivals” and “iPASS especially common in the south” are general observations. | Re-check against the operator links in each guide before presentations. |
| Transport photos | All eight were taken in Taiwan (Taipei, New Taipei, Taoyuan, Taichung). Some are several years old: the EasyCard add-value machines (2010) and Taipei Metro gates (2019) may look different today, and newer gates also accept bank cards. Photos are illustrations, not current instructions. | Re-check before presentations; replace with recent photos taken by the author where possible. |
| Store and dish photos | Each photo shows **one example**: one branch of a chain, or one vendor's version of a dish. Real branches and dishes vary. Each was checked visually against its Commons title and description. Most are from Taiwan; the photos of boiled dumplings, fried dough sticks and sesame noodles do not state a location (the sesame-noodle photo's description suggests mainland China), so their captions make no place claim. The braised pork rice photo also shows a piece of braised pork (a common add-on). No photo of a Taiwanese rice roll (飯糰) with a usable licence was found, so that card keeps its Chinese-character tile. International grocery and household stores have no photo because no suitable Taiwanese example was found. | Replace with photos taken in Taiwan by the author when possible. |
| Dish descriptions and typical ingredients | General descriptions; recipes vary by vendor. The UI states that ingredients are typical, not verified. | Optional review by a local student. |
| Drinks (winter melon tea, papaya milk, sugarcane juice, lemon aiyu, oolong tea, passion fruit green tea) | Added 2026-12-09 as general descriptions with no prices or brands. Five have Commons photos taken in Taiwan (licences read from Commons and recorded in IMAGE_CREDITS.md). The winter melon tea photo is captioned “Taiwan” but has no GPS. The oolong card shows a Shilin tea shop rather than a cup. No Taiwan photo was found for passion fruit green tea or the rice roll (飯糰): the only candidates were taken in mainland China, so those keep the Chinese-name tile. | Add Taiwan photos for those two if any become available; optional review by a local student. |
| Night markets and ordering basics | Added 2026-12-09. Each market fact (location, nearest station, what it is known for) comes from the linked Taiwan Tourism Administration, Keelung City or Tainan City page; all links responded on 2026-12-09. No opening hours or prices are shown: Tainan’s markets open on set days, so the card links to the Tainan page. Travel Taipei and Kaohsiung tourism pages refused automated access, so national pages are used. The general tips (cash, queues, seating, rubbish, cross-contact) and ordering tips are common practice, not official rules. The sugar and ice level names are widely used, but amounts vary by shop. Per-dish order phrases were removed because printed menus can be translated with a phone camera. | Optional review by a local student; re-check market pages when links are re-checked. |
| Destination descriptions | General, widely documented facts; all link to official visitor sites. No opening hours or prices are stated. | Re-check seasonal notes (e.g. Taroko, Alishan Forest Railway) before presentations. |
| Transport comparison ratings | Relative, qualitative ratings (low/medium/high) — not fares or times. | None. |

## Review checklist for each update

1. Re-run the link check (any HTTP client; record final status codes) and update `LAST_LINK_CHECK` in `src/data/sources.ts` plus individual `verified` dates.
2. Re-read the NIA, BOCA and NHI pages for the ARC deadline and NHI eligibility, and update the arrival tasks with cited figures if they are now clearly stated.
3. Check Taroko and Alishan access status.
4. Check store brand changes (e.g. PROSPERiTY PLAZA).
5. Run `npm test` (data-integrity test) and update this file.
