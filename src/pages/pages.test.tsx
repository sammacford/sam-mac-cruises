import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Layout } from "../components/Layout";
import { AGENCY, HOST_AGENCY } from "../data/site";
import { HomePage } from "./Home";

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

  it("carries the host-agency disclosure — membership claimed, no personal credential claims", () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>,
    );
    const text = document.body.textContent ?? "";
    expect(text).toContain(HOST_AGENCY.membershipLine);
    expect(text).not.toMatch(/CLIA|IATAN/);
    expect(text).not.toMatch(/accredit/i);
  });
});

describe("HomePage", () => {
  it("leads with the agency headline and the talking planner", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Any Cruise. Any Destination. One Trusted Advisor.",
    );
    expect(screen.getAllByText(/Tell me where you want to go/).length).toBeGreaterThan(0);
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
