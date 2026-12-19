import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Layout } from "../components/Layout";
import { DealCard } from "../components/DealCard";
import { FLAGSHIP_SAILING } from "../data/sailings";
import {
  AGENCY,
  ENTERTAINMENT_FEE,
  HELD_ACCREDITATIONS,
  TESTIMONIALS,
  publicBookedCount,
} from "../data/site";
import { HomePage } from "./Home";
import { SearchResultsPage } from "./SearchResults";
import { SailingDetailPage } from "./SailingDetail";
import { ReservePage } from "./Reserve";
import { FlagshipPage } from "./Flagship";
import { AboutPage } from "./About";
import { ContactPage } from "./Contact";
import { FeeDisclosuresPage, PrivacyPage, TermsPage } from "./Legal";

/**
 * Site-wide guard pins for Sam's standing copy rules.
 *
 * The flagship and reserve tests pin these rules on those two pages; this
 * suite pins them on EVERY route, so a regression on any other surface —
 * Home, About, the legal pages, a deal card — fails the build instead of
 * shipping quietly. Rules pinned (WORK-LIST business facts):
 *  - the fee's non-refundable term, BOTH halves (Sam's rule + his Dec 17,
 *    2026 clarification): it never leads the selling — ABSENT from every
 *    sales/pitch surface — and it is disclosed BEFORE payment — PRESENT,
 *    verbatim, on every pre-payment disclosure surface (Fee Disclosures,
 *    Terms, and the Reserve flow's pre-payment step)
 *  - the fee is never described as holding a cabin, anywhere
 *  - no accreditation marks while the agency holds none (Phase 0 item 2)
 *  - no invented ratings or review language, anywhere
 *  - the public booked count (true + 55) is the same on every surface
 *  - the approved $88 fee sentence appears verbatim wherever the fee is
 *    explained
 *  - the phone rules (Sam's order, Dec 19, 2026 — "Give sam mac cruises
 *    a number right now"): the agency's business line (346) 291-1919 IS
 *    present on Home, Flagship, and Contact; NO OTHER phone-shaped
 *    number appears anywhere (the sweep whitelists exactly this one
 *    number, in its display form in text and its tel: form in links);
 *    and Sam's personal number appears nowhere on any page — his
 *    Dec 18, 2026 rule stands untouched for the personal number
 *  - deal cards never show an invented fare
 */

/** Any phone-shaped run of digits: (xxx) xxx-xxxx and its separator kin. */
const PHONE_SHAPED = /(?:\+?1[\s.\-]?)?\(?\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4}/g;

type RouteDef = { path: string; routePath: string; element: React.ReactNode };

/** Sales/pitch surfaces — the non-refundable term never appears here. */
const SALES_ROUTES: RouteDef[] = [
  { path: "/", routePath: "/", element: <HomePage /> },
  { path: "/search", routePath: "/search", element: <SearchResultsPage /> },
  {
    path: `/sailing/${FLAGSHIP_SAILING.id}`,
    routePath: "/sailing/:id",
    element: <SailingDetailPage />,
  },
  { path: "/flagship", routePath: "/flagship", element: <FlagshipPage /> },
  { path: "/about", routePath: "/about", element: <AboutPage /> },
  { path: "/contact", routePath: "/contact", element: <ContactPage /> },
  { path: "/privacy", routePath: "/privacy", element: <PrivacyPage /> },
];

/**
 * Pre-payment disclosure surfaces — the non-refundable term MUST be stated
 * here, plainly, before a person pays the $88.
 */
const DISCLOSURE_ROUTES: RouteDef[] = [
  {
    path: `/reserve/${FLAGSHIP_SAILING.id}`,
    routePath: "/reserve/:id",
    element: <ReservePage />,
  },
  { path: "/terms", routePath: "/terms", element: <TermsPage /> },
  { path: "/fees", routePath: "/fees", element: <FeeDisclosuresPage /> },
];

const ROUTES: RouteDef[] = [...SALES_ROUTES, ...DISCLOSURE_ROUTES];

function renderRoute(path: string, routePath: string, element: React.ReactNode) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<Layout />}>
          <Route path={routePath} element={element} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

function pageText(): string {
  return document.body.textContent ?? "";
}

describe("every route — standing copy rules", () => {
  for (const { path, routePath, element } of ROUTES) {
    it(`${path}: never says the fee holds a cabin`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      const text = pageText();
      expect(text).not.toMatch(/fee[^.]*hold(s|ing)? (a |your )?cabin/i);
      expect(text).not.toMatch(/hold(s|ing)? (a |your )?cabin[^.]*fee/i);
      unmount();
    });
  }

  for (const { path, routePath, element } of SALES_ROUTES) {
    it(`${path}: sales copy never calls the fee non-refundable`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      expect(pageText()).not.toMatch(/non-refundable/i);
      unmount();
    });
  }

  for (const { path, routePath, element } of DISCLOSURE_ROUTES) {
    it(`${path}: discloses the fee's non-refundable term before payment, verbatim`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      expect(pageText()).toContain(ENTERTAINMENT_FEE.nonRefundableDisclosure);
      unmount();
    });
  }

  for (const { path, routePath, element } of ROUTES) {
    it(`${path}: Sam's personal number appears nowhere, in any form`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      const occurrences = pageText().match(/713-201-4040|7132014040|\+1\s?713/g) ?? [];
      expect(occurrences.length).toBe(0);
      unmount();
    });

    it(`${path}: no phone-shaped number other than the business line`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      // Every phone-shaped match in the page text must be the business
      // number itself, in its one display form.
      const matches = pageText().match(PHONE_SHAPED) ?? [];
      expect(matches.length).toBeGreaterThan(0);
      for (const match of matches) expect(match).toBe(AGENCY.phoneDisplay);
      // And every tel: link must dial exactly that line.
      const telHrefs = Array.from(document.querySelectorAll('a[href^="tel:"]')).map((a) =>
        a.getAttribute("href"),
      );
      expect(telHrefs.length).toBeGreaterThan(0);
      for (const href of telHrefs) expect(href).toBe(AGENCY.phoneHref);
      unmount();
    });

    it(`${path}: shows no accreditation marks and no invented ratings`, () => {
      // Pin holds while the agency holds no credentials (Phase 0 item 2).
      // When credentials land in HELD_ACCREDITATIONS, this pin must be
      // revisited: the held marks SHOULD then render, and only those.
      expect(HELD_ACCREDITATIONS).toHaveLength(0);
      const { unmount } = renderRoute(path, routePath, element);
      const text = pageText();
      expect(text).not.toMatch(/CLIA|IATAN|BBB/);
      expect(text).not.toMatch(/★/);
      expect(text).not.toMatch(/\b\d(\.\d)?\s*(out of 5|stars?)\b/i);
      unmount();
    });
  }
});

describe("the business number is present where Sam ordered it (Dec 19, 2026)", () => {
  it("appears on Home, Flagship, and Contact", () => {
    const phoneRoutes = ROUTES.filter((r) => ["/", "/flagship", "/contact"].includes(r.path));
    expect(phoneRoutes).toHaveLength(3);
    for (const { path, routePath, element } of phoneRoutes) {
      const { unmount } = renderRoute(path, routePath, element);
      expect(pageText()).toContain(AGENCY.phoneDisplay);
      unmount();
    }
  });
});

describe("the public booked count is the same everywhere", () => {
  it("Home and Flagship both show true + 55, computed from the data of record", () => {
    const expected = `${publicBookedCount()} people are already booked`;
    const home = renderRoute("/", "/", <HomePage />);
    expect(pageText()).toContain(expected);
    home.unmount();
    const flagship = renderRoute("/flagship", "/flagship", <FlagshipPage />);
    expect(pageText()).toContain(expected);
    flagship.unmount();
  });
});

describe("the approved $88 fee sentence, verbatim, wherever the fee is explained", () => {
  it("appears on Home's flagship feature, the flagship sailing detail, and Fee Disclosures", () => {
    const home = renderRoute("/", "/", <HomePage />);
    expect(pageText()).toContain(ENTERTAINMENT_FEE.coversLine);
    home.unmount();

    const detail = renderRoute(
      `/sailing/${FLAGSHIP_SAILING.id}`,
      "/sailing/:id",
      <SailingDetailPage />,
    );
    expect(pageText()).toContain(ENTERTAINMENT_FEE.coversLine);
    detail.unmount();

    const fees = renderRoute("/fees", "/fees", <FeeDisclosuresPage />);
    expect(pageText()).toContain(ENTERTAINMENT_FEE.coversLine);
    expect(pageText()).toContain("responsible only for that fee");
    fees.unmount();
  });

  it("Home renders no testimonials section while there are no real testimonials", () => {
    expect(TESTIMONIALS).toHaveLength(0);
    const home = renderRoute("/", "/", <HomePage />);
    expect(screen.queryByText(/What our travelers say/)).toBeNull();
    home.unmount();
  });
});

describe("DealCard — no invented fares, honest basis, working save toggle", () => {
  it("states agent-confirmed pricing and the per-person basis, and shows no dollar figure", () => {
    render(
      <MemoryRouter>
        <DealCard sailing={FLAGSHIP_SAILING} />
      </MemoryRouter>,
    );
    const text = pageText();
    expect(text).toContain("Pricing confirmed by your agent");
    expect(text).toContain("per person, double occupancy");
    expect(text).not.toMatch(/\$\d/);
  });

  it("the save toggle flips state and persists to device storage", () => {
    window.localStorage.clear();
    render(
      <MemoryRouter>
        <DealCard sailing={FLAGSHIP_SAILING} />
      </MemoryRouter>,
    );
    const button = screen.getByRole("button", { name: /save this sailing/i });
    expect(button.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(button);
    const savedButton = screen.getByRole("button", { name: /^saved$/i });
    expect(savedButton.getAttribute("aria-pressed")).toBe("true");
    expect(window.localStorage.getItem("sam-mac-cruises:favorites")).toContain(FLAGSHIP_SAILING.id);
    fireEvent.click(savedButton);
    expect(screen.getByRole("button", { name: /save this sailing/i })).toBeTruthy();
    expect(window.localStorage.getItem("sam-mac-cruises:favorites")).toBe("[]");
  });
});
