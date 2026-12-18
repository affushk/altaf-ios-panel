# QA · December 18, 2026

- **Content:** 114 pages in six sections, 35 hero/team/villain profiles, 33 event chapters (including the latest snapshot). Every page has original English, Hindi and Roman Hinglish body copy. Credit and issue metadata use source spellings. The 1939–2026 timeline indexes covered events; years with no indexed material are marked.
- **Browser:** 24/24 checks passed across desktop Chromium, Chromium at 320 px and iPhone-sized touch emulation, and 390 px WebKit. Tested repository subfolder hosting, touch swipes, visible chapter changes, all 114 TOC entries, search and year/character/Comics-MCU filters, all languages, theme, saved bookmark/favourite, story link copying, zoom, progress, quiz, scroll mode, all bundled images, offline reopening and turning pages. Zero failing local HTTP requests or application exceptions in the suite.
- **Additional controls:** Two-finger pinch, chapter deep links, scroll-mode progress after reload, print output, and the narration and app-prompt hooks were exercised. Audible narration and installation on a physical phone were not verified.
- **Source limitations:** Publisher/distributor records and original-issue cover catalog links are included. The published reads and announced projects are distinguished as of December 18, 2026; this is not an exhaustive catalog. Links returning definite not-found or server errors in the automated check were omitted when a relevant replacement remained. Some external reference pages restricted automated access; content on third-party sites can change. No Marvel artwork is rehosted or hotlinked.
- **Deployment:** Validated as a static repository-subfolder site. GitHub redirected repository creation to sign-in; no GitHub deployment was made and no other project was touched. Follow README.md to deploy the package.

Reproduce data checks with `python3 tests/check-data.py`. If you already use Playwright, `node tests/browser-qa.cjs` runs the local browser tests; set `ZEN_TRY_WEBKIT=1` to include WebKit when installed. Tests do not run in production and no Playwright install is required to use this website.

## Mobile e-book edition

WebKit browser test, 2026-12-18: cover and chapter navigation, simulated touch sequences for left/right, vertical-gesture rejection, back/next buttons, bookmark, chapter search, language switching, art zoom, 114-page scroll mode, and reload/navigation from service-worker cache when the origin returns 503. No uncaught page exceptions. Layout checked at 320, 360, 393, 430, 768 and 1366 CSS pixels on the cover, welcome page, multiple character/event pages, and back cover without horizontal overflow. All 35 profile pages showed a loaded original vector illustration; team pages feature a named representative. These are browser checks, not tests on a physical phone.

## Editorial edition

Browser-tested the official-media and font changes on 320/360/393/430/768/1366 CSS-pixel widths, both page-turn directions, inline visual/zoom, **Aa** preferences persisted through reload, bookmark, chapters, search, language switching, and offline text. Each character page links to an official source. Official video availability was checked with YouTube oEmbed and press-image URLs returned image responses. Availability of external video playback can vary by browser, network or region. Media is not shipped offline.
