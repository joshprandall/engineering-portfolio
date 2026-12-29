# Navigation, accessibility and performance checks

The December 28 Learn update improves keyboard navigation and reduces the work needed to open the glossary and path directory. The comparison uses the staged release at `05eebc4` and a local preview with the updated files.

## Rendered checks

The browser audit uses a fresh Chromium page with reduced motion at 390 × 844 and 1440 × 960. It covers the 83 portfolio pages that use the shared navigation. Each page is checked for a main landmark, one visible primary heading, a visible skip link on focus, working keyboard focus transfer, exactly one current navigation link and page overflow. The audit inspects the browser accessibility tree for unnamed interactive controls. It also checks visible images for missing alternative text attributes, duplicate IDs, unresolved ARIA references, local HTTP failures and uncaught page errors.

The early run exposed a keyboard problem on all 83 pages. The links precede the trigger in the document, so Enter opened the menu but left keyboard users past the links. Enter now focuses the first link, Arrow Up opens at the last link and Escape returns focus to the trigger. Metadata arriving from the server preserves focus. Navigation now identifies the parent section on 21 additional pages. The Capstones page gained a skip link and focus now transfers to the main landmark throughout the shared shell.

The updated search controls, project learning domain selector and security tool category selector have accessible names. The Learn section menu scrolls horizontally to keep the current section visible without moving the document. Four additional 320-pixel checks covered Paths, Verification, the workshop and a lesson with an interactive lab.

## Initial rendering cost

| Page | Elements before | Elements after | Reduction |
| --- | ---: | ---: | ---: |
| Learning Paths | 22,588 | 3,873 | 82.9% |
| Glossary | 10,111 | 765 | 92.4% |

Counts are DOM elements at startup, before opening any syllabus or loading another glossary batch. They measure the size of the rendered document. Load time depends on network conditions and the device.

- **Paths** builds a syllabus only when the reader opens it. Search can still find lessons in collapsed paths. Tests expanded all 300 syllabi and compared all 4,077 links with the ordered lesson IDs. They also exercised the Advanced filter, clearing filters, keyboard expansion, reopening, and saved reflection state.
- **Glossary** shows 42 of 1,600 terms initially. Both layouts loaded another 42, moved focus to the first new card and found the last alphabetical term through search.

The shared catalog remains the largest initial cost. `knowledge-data.js` alone is about 24.2 MiB decoded. The audit reports decoded script, link, fetch and XHR resource sizes along with local DOMContentLoaded timings for investigation. Compression affects network transfer separately. A future change could load a compact search index first and load detailed lesson bodies on demand.

## Boundaries and reproduction

All 91 HTML documents were scanned for title, language, viewport and zoom restrictions. The legacy redirect and seven isolated game or simulation pages are outside the shared-shell browser loop. Three preserved Evil Wizard pages restrict zoom. The game internals were left unchanged.

After building the runtime, run `node tools/audit-shared-pages.cjs > audit.jsonl`. Set `PORTFOLIO_RUNTIME_ROOT` for an alternate staged directory, `PORTFOLIO_BROWSER_EXECUTABLE` for an installed Chromium executable or `AUDIT_WIDTHS` for alternate widths. Pass filenames as arguments to retest specific pages.

These automated checks do not establish WCAG conformance, physical-device support, screen-reader usability, all color combinations over moving scenes or external video availability. Third-party requests are blocked during this local test.
