import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Layout } from "../components/Layout";
import { AGENCY } from "../data/site";
import { HomePage } from "./Home";
import { SearchResultsPage } from "./SearchResults";

describe("Layout", () => {
  it("carries the business number — and only that number (Sam's Dec 19, 2026 order)", () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>,
    );
    const text = document.body.textContent ?? "";
    // The agency's business line is present (header + footer)…
    expect(text).toContain(AGENCY.phoneDisplay);
    // …every tel: link on the page dials exactly that line…
    const telHrefs = Array.from(document.querySelectorAll('a[href^="tel:"]')).map((a) =>
      a.getAttribute("href"),
    );
    expect(telHrefs.length).toBeGreaterThan(0);
    for (const href of telHrefs) expect(href).toBe(AGENCY.phoneHref);
    // …and Sam's personal number appears nowhere, in any form.
    expect(text).not.toMatch(/713-201-4040|7132014040|\+1\s?713/);
  });

  it("shows no accreditation marks while the agency holds none", () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>,
    );
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/CLIA|IATAN|BBB/);
  });
});

describe("HomePage", () => {
  it("leads with the search bar and features the flagship sailing", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.getByRole("button", { name: /search cruises/i })).toBeTruthy();
    expect(screen.getAllByText(/2027 Houston Party Cruise/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Carnival Horizon/).length).toBeGreaterThan(0);
  });

  it("uses plainly-marked photo placeholders, never stock filler", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.getAllByText(/Photo placeholder/).length).toBeGreaterThan(0);
  });
});

describe("SearchResultsPage", () => {
  it("shows the flagship for a Galveston search and an honest empty state for Alaska", () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={["/search?port=Galveston"]}>
        <SearchResultsPage />
      </MemoryRouter>,
    );
    expect(screen.getByText(/1 curated sailing/)).toBeTruthy();
    unmount();

    render(
      <MemoryRouter initialEntries={["/search?destination=Alaska"]}>
        <SearchResultsPage />
      </MemoryRouter>,
    );
    expect(screen.getByText(/No curated sailing matches/)).toBeTruthy();
  });
});
