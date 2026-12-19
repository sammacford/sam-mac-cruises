import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Layout } from "../components/Layout";
import { FLAGSHIP_SAILING } from "../data/sailings";
import {
  AGENCY,
  ENTERTAINMENT_FEE,
  HOST_AGENCY,
  SMECRUISE_URL,
  TESTIMONIALS,
  publicBookedCount,
} from "../data/site";
import { HomePage } from "./Home";
import {
  CruiseLinesIndexPage,
  DestinationGuidePage,
  DestinationsIndexPage,
  ExperienceGuidePage,
  ExperiencesIndexPage,
  LineGuidePage,
} from "./Guides";
import { GroupCruisesPage } from "./GroupCruises";
import { ReservePage } from "./Reserve";
import { AboutPage } from "./About";
import { ContactPage } from "./Contact";
import { FeeDisclosuresPage, PrivacyPage, TermsPage } from "./Legal";

/**
 * Site-wide guard pins for Sam's standing copy rules, re-pinned to the
 * CORRECTED direction (DESIGN-DIRECTION-CORRECTED-2026-12-19.md).
 *
 * Rules pinned:
 *  - the fee's non-refundable term, BOTH halves (Sam's rule + his
 *    Dec 17, 2026 clarification): ABSENT from every sales/pitch
 *    surface, and PRESENT verbatim on every pre-payment disclosure
 *    surface (Fee Disclosures, Terms, and the hosted sailing's Reserve
 *    step)
 *  - the fee is never described as holding a cabin, anywhere
 *  - the $88 fee machinery (its description, its deposit step) appears
 *    ONLY where that product is described — the Group Cruises page,
 *    its Reserve step, and the Fee Disclosures
 *  - CREDENTIALS, RE-PINNED (Dec 19, 2026): the old pin asserted the
 *    agency held nothing and banned credential words outright. The
 *    agency now holds a real credential — membership in Outside
 *    Agents (enrolled Dec 19, 2026) — so the pin now asserts the
 *    corrected discipline instead: the membership claim IS present,
 *    worded exactly as decided, on every route (the footer carries
 *    it); and NO personal credential claim is made anywhere — the
 *    words CLIA/IATAN never appear (Sam holds no card of his own; the
 *    claim is membership + host standing), no "accredited" claims, no
 *    borrowed badges, and the retired "we don't hold accreditations
 *    yet" copy is gone
 *  - no invented ratings or review language, anywhere
 *  - the public booked count (true + 55) is the same on every surface
 *    that shows the hosted product's count
 *  - the phone rules (Sam's order, Dec 19, 2026): the business line
 *    (346) 291-1919 IS present; NO OTHER phone-shaped number appears
 *    anywhere; Sam's personal number appears nowhere
 */

/** Any phone-shaped run of digits: (xxx) xxx-xxxx and its separator kin. */
const PHONE_SHAPED = /(?:\+?1[\s.\-]?)?\(?\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4}/g;

type RouteDef = { path: string; routePath: string; element: React.ReactNode };

/** Sales/pitch surfaces — the non-refundable term never appears here. */
const SALES_ROUTES: RouteDef[] = [
  { path: "/", routePath: "/", element: <HomePage /> },
  { path: "/cruise-lines", routePath: "/cruise-lines", element: <CruiseLinesIndexPage /> },
  {
    path: "/cruise-lines/carnival",
    routePath: "/cruise-lines/:slug",
    element: <LineGuidePage />,
  },
  { path: "/destinations", routePath: "/destinations", element: <DestinationsIndexPage /> },
  {
    path: "/destinations/alaska",
    routePath: "/destinations/:slug",
    element: <DestinationGuidePage />,
  },
  { path: "/experiences", routePath: "/experiences", element: <ExperiencesIndexPage /> },
  {
    path: "/experiences/family",
    routePath: "/experiences/:slug",
    element: <ExperienceGuidePage />,
  },
  { path: "/group-cruises", routePath: "/group-cruises", element: <GroupCruisesPage /> },
  { path: "/reserve", routePath: "/reserve", element: <ReservePage /> },
  { path: "/about", routePath: "/about", element: <AboutPage /> },
  { path: "/contact", routePath: "/contact", element: <ContactPage /> },
  { path: "/privacy", routePath: "/privacy", element: <PrivacyPage /> },
];

/**
 * Pre-payment disclosure surfaces — the non-refundable term MUST be
 * stated here, plainly, before a person pays the $88.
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
      const matches = pageText().match(PHONE_SHAPED) ?? [];
      expect(matches.length).toBeGreaterThan(0);
      for (const match of matches) expect(match).toBe(AGENCY.phoneDisplay);
      const telHrefs = Array.from(document.querySelectorAll('a[href^="tel:"]')).map((a) =>
        a.getAttribute("href"),
      );
      expect(telHrefs.length).toBeGreaterThan(0);
      for (const href of telHrefs) expect(href).toBe(AGENCY.phoneHref);
      unmount();
    });

    it(`${path}: credentials discipline — membership claimed exactly, no personal credential claims`, () => {
      const { unmount } = renderRoute(path, routePath, element);
      const text = pageText();
      // The membership claim IS present, worded exactly as decided —
      // the footer carries it on every route.
      expect(text).toContain(HOST_AGENCY.membershipLine);
      // No personal credential claims: Sam holds no CLIA card or IATAN
      // accreditation of his own, so those words never appear at all.
      expect(text).not.toMatch(/CLIA|IATAN/);
      expect(text).not.toMatch(/accredit/i);
      expect(text).not.toMatch(/BBB/);
      // The retired honest-box copy is gone.
      expect(text).not.toContain("don’t hold industry accreditations yet");
      // No invented ratings.
      expect(text).not.toMatch(/★/);
      expect(text).not.toMatch(/\b\d(\.\d)?\s*(out of 5|stars?)\b/i);
      unmount();
    });
  }
});

describe("the business number is present where Sam ordered it (Dec 19, 2026)", () => {
  it("appears on Home, Group Cruises, and Contact", () => {
    const phoneRoutes = ROUTES.filter((r) =>
      ["/", "/group-cruises", "/contact"].includes(r.path),
    );
    expect(phoneRoutes).toHaveLength(3);
    for (const { path, routePath, element } of phoneRoutes) {
      const { unmount } = renderRoute(path, routePath, element);
      expect(pageText()).toContain(AGENCY.phoneDisplay);
      unmount();
    }
  });
});

describe("the public booked count is the same wherever the product's count is shown", () => {
  it("Home's hosted band and Group Cruises both show true + 55", () => {
    const expected = `${publicBookedCount()} people are already booked`;
    const home = renderRoute("/", "/", <HomePage />);
    expect(pageText()).toContain(expected);
    home.unmount();
    const group = renderRoute("/group-cruises", "/group-cruises", <GroupCruisesPage />);
    expect(pageText()).toContain(expected);
    group.unmount();
  });
});

describe("the approved $88 fee sentence, verbatim, only where the product is described", () => {
  it("appears on Group Cruises, the sailing's Reserve step, and Fee Disclosures", () => {
    const group = renderRoute("/group-cruises", "/group-cruises", <GroupCruisesPage />);
    expect(pageText()).toContain(ENTERTAINMENT_FEE.coversLine);
    expect(pageText()).toContain("responsible only for that fee");
    group.unmount();

    const reserve = renderRoute(
      `/reserve/${FLAGSHIP_SAILING.id}`,
      "/reserve/:id",
      <ReservePage />,
    );
    expect(pageText()).toContain(ENTERTAINMENT_FEE.coversLine);
    reserve.unmount();

    const fees = renderRoute("/fees", "/fees", <FeeDisclosuresPage />);
    expect(pageText()).toContain(ENTERTAINMENT_FEE.coversLine);
    expect(pageText()).toContain("responsible only for that fee");
    fees.unmount();
  });

  it("the agency-wide surfaces never explain the fee — it is not an agency fee", () => {
    for (const { path, routePath, element } of SALES_ROUTES.filter((r) =>
      ["/", "/about", "/contact", "/cruise-lines/carnival", "/destinations/alaska"].includes(
        r.path,
      ),
    )) {
      const { unmount } = renderRoute(path, routePath, element);
      expect(pageText()).not.toContain(ENTERTAINMENT_FEE.coversLine);
      unmount();
    }
  });

  it("Home renders no testimonials section while there are no real testimonials", () => {
    expect(TESTIMONIALS).toHaveLength(0);
    const home = renderRoute("/", "/", <HomePage />);
    expect(screen.queryByText(/What our travelers say/)).toBeNull();
    home.unmount();
  });
});

describe("Home's hosted band — one band, one button out", () => {
  it("links to SMECruise.com exactly once, and the band is never the hero", () => {
    const home = renderRoute("/", "/", <HomePage />);
    const smeLinks = Array.from(document.querySelectorAll("a")).filter(
      (a) => a.getAttribute("href") === SMECRUISE_URL,
    );
    expect(smeLinks).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "Any Cruise. Any Destination. One Trusted Advisor.",
    );
    home.unmount();
  });
});
