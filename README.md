# Sam Mac Cruises — site scaffold

Structure-only scaffold for Sam's cruise travel agency, built CODE FIRST in
our own code (WORK-LIST Phase 0/2/3 skeleton). It is built to be pushed
cleanly into `sammacford/sam-mac-cruises` on GitHub when that repo is
created (a Tiffany/Sam step — see `../WORK-LIST.md` item 3).

## What stands

- **Stack:** Vite + React + TypeScript, React Router, Vitest.
- **Pages (structure only, no design polish):** home (hero + search bar,
  flagship feature, deal cards, why-book-with-an-agent, trust row),
  search results, sailing detail template, deposit-first reservation shell,
  flagship 2027 Houston Party Cruise page, About/trust, Contact, and
  Terms / Privacy / Fee Disclosures.
- **Logic (`src/lib`):** itemized fare math, deposit-first plan math,
  real-date countdown, search filtering — all unit-tested.
- **Facts (`src/data`):** the business facts of record (the $88 fee rules,
  public booked count = true + 55, phone 713-201-4040) and the curated
  sailing model. **There are no fare fields anywhere** — prices are
  hand-verified before they are published, never invented.

## Deliberately NOT here yet

- **No pictures.** Chad creates all pictures; every image slot is a
  plainly-marked `PlaceholderImage`.
- **No design polish.** The team design consultation (WORK-LIST Phase 1)
  precedes real design.
- **No live booking or payment.** The reservation flow is a shell; it goes
  live only when the agency credentials (Phase 0 item 2) are held.
- **No accreditations or testimonials.** Both render only from data that
  stays empty until the real thing exists.

## Develop

```sh
npm install
npm run dev     # local dev server
npm test        # vitest
npm run build   # typecheck + production build
```
