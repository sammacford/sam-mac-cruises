import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Layout } from "../components/Layout";
import { DealCard } from "../components/DealCard";
import { FLAGSHIP_SAILING } from "../data/sailings";
import {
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
 *  - the fee is never called "non-refundable" in public copy, anywhere
 *  - the fee is never described as holding a cabin, anywhere
 *  - no accreditation marks while the agency holds none (Phase 0 item 2)
 *  - no invented ratings or review language, anywhere
 *  - the public booked count (true + 55) is the same on every surface
 *  - the approved $88 fee sentence appears verbatim wherever the fee is
 *    explained
 *  - every page is within one tap of the public phone number
 *  - deal cards never show an invented fare
 */

const ROUTES: { path: string; routePath: string; element: React.ReactNode }[] = [
  { path: "/", routePath: "/", element: <HomePage /> },
  { path: "/search", routePath: "/search", element: <SearchResultsPage /> },
  {
    path: `/sailing/${FLAGSHIP_SAILING.id}`,
    routePath: "/sailing/:id",
    element: <SailingDetailPage />,
  },
  {
    path: `/reserve/${FLAGSHIP_SAILING.id}`,
    routePath: "/reserve/:id",
    element: <ReservePage />,
  },
  { path: "/flagship", routePath: "/flagship", element: <FlagshipPage /> },
  { path: "/about", routePath: "/about", element: <AboutPage /> },
  { path: "/contact", routePath: "/contact", element: <ContactPage /> },
  { path: "/terms", routePath: "/terms", element: <TermsPage /> },
  { path: "/privacy", routePath: "/privacy", element: <PrivacyPage /> },
  { path: "/fees", routePath: "/fees", element: <FeeDisclosuresPage /> },
];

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
    it(`${path}: never calls the fee non-refundable and never says it holds a cabin`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      const text = pageText();
      expect(text).not.toMatch(/non-refundable/i);
      expect(text).not.toMatch(/fee[^.]*hold(s|ing)? (a |your )?cabin/i);
      expect(text).not.toMatch(/hold(s|ing)? (a |your )?cabin[^.]*fee/i);
      unmount();
    });

    it(`${path}: carries the public phone number in header and footer`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      const occurrences = pageText().match(/713-201-4040/g) ?? [];
      expect(occurrences.length).toBeGreaterThanOrEqual(2);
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
