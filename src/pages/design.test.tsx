import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Layout } from "../components/Layout";
import { ConversationForm } from "../components/ConversationForm";
import { HOST_AGENCY } from "../data/site";
import { HomePage } from "./Home";
import { LineGuidePage } from "./Guides";

/**
 * Corrected-direction design pins
 * (DESIGN-DIRECTION-CORRECTED-2026-12-19.md). The site-rules suite
 * pins Sam's copy rules on every route; this suite pins the corrected
 * design's own promises: the agency-wide split hero, the 4-point
 * trust strip, the planner-first Plan My Cruise section with the form
 * as fallback, the three browse shelves, why/how/Meet Sam, ONE hosted
 * band, the credentials wording, the header nav, and the sticky bar.
 */

function renderHome() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

describe("Home — the corrected direction, in order", () => {
  it("hero is the agency, not a sailing: headline, line breadth, advisor intro", () => {
    renderHome();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Any Cruise. Any Destination. One Trusted Advisor.",
    );
    const text = document.body.textContent ?? "";
    expect(text).toContain(
      "Carnival, Royal Caribbean, Norwegian, Celebrity, Princess, MSC, Disney, Virgin Voyages and more",
    );
    expect(text).toContain("confirmed in writing by Sam Mac");
    expect(text).toContain("Your advisor: Sam Mac Ford.");
    expect(screen.getByRole("link", { name: "Plan My Cruise" })).toBeTruthy();
  });

  it("runs no countdown (the direction bans countdowns outright)", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/days until we sail|sails in \d+ days/i);
  });

  it("sections land in the corrected order", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    const order = [
      "Any Cruise. Any Destination. One Trusted Advisor.",
      "Outside Agents Member",
      "Tell me where you want to go",
      "Browse by Cruise Line",
      "Browse by Destination",
      "Browse by Experience",
      "Why book with Sam",
      "Three steps, no surprises",
      "The advisor behind the agency",
      "Featured hosted sailing",
      "Before you ask",
    ];
    const positions = order.map((marker) => text.indexOf(marker));
    for (const pos of positions) expect(pos).toBeGreaterThan(-1);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("the trust strip carries the corrected four points", () => {
    renderHome();
    for (const point of [
      "Outside Agents Member",
      "All Major Cruise Lines",
      "Written Price Confirmation",
      "Houston, Texas",
    ]) {
      expect(screen.getAllByText(point).length).toBeGreaterThan(0);
    }
  });

  it("browse shelves carry all nine line cards, six destinations, six experiences", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    for (const name of [
      "Carnival Cruise Line",
      "Royal Caribbean",
      "Norwegian Cruise Line",
      "Celebrity Cruises",
      "Princess Cruises",
      "MSC Cruises",
      "Disney Cruise Line",
      "Virgin Voyages",
      "Holland America, Cunard, Viking & River Cruises",
    ]) {
      expect(text).toContain(name);
    }
    for (const name of [
      "Caribbean & Bahamas",
      "Alaska",
      "Europe & Mediterranean",
      "Hawaii & Pacific",
      "Mexico",
      "Transatlantic & Panama Canal",
    ]) {
      expect(text).toContain(name);
    }
    for (const name of [
      "Family Cruises",
      "Couples & Romance",
      "Luxury Cruises",
      "Group Cruises",
      "Adults-Only Cruises",
      "First-Time Cruisers",
    ]) {
      expect(text).toContain(name);
    }
    // Destination cards carry honest planning cues, never prices.
    expect(text).toContain("Best months");
    expect(text).toContain("Typical trips");
  });

  it("the whole homepage shows no dollar figure — no fares anywhere", () => {
    renderHome();
    expect(document.body.textContent ?? "").not.toMatch(/\$\d/);
  });

  it("Meet Sam carries the credentials block, worded exactly — and the retired box is gone", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    expect(text).toContain(HOST_AGENCY.membershipLine);
    expect(text).toContain(HOST_AGENCY.depositLine);
    expect(text).toContain(HOST_AGENCY.writtenConfirmationLine);
    expect(text).not.toContain("don’t hold industry accreditations yet");
  });
});

describe("ConversationForm — the conversation starter", () => {
  it("carries the corrected fields, all optional except contact, and no fee checkbox by default", () => {
    render(<ConversationForm />);
    expect(screen.getByLabelText(/Where do you want to go/)).toBeTruthy();
    expect(screen.getByLabelText(/Rough timing/)).toBeTruthy();
    expect(screen.getByLabelText(/Who’s traveling/)).toBeTruthy();
    expect(screen.getByLabelText(/Your name/)).toBeTruthy();
    expect(screen.getByLabelText(/Email or phone/)).toBeTruthy();
    expect(screen.getByLabelText(/How should Sam reply/)).toBeTruthy();
    expect(screen.queryByText(/Entertainment & Event Fee covers private events only/)).toBeNull();
  });

  it("pre-fills the trip field from the topic it was handed", () => {
    const { container } = render(<ConversationForm topic="An Alaska cruise" />);
    const input = container.querySelector('input[name="trip"]') as HTMLInputElement;
    expect(input.value).toBe("An Alaska cruise");
  });

  it("shows the settled fee-understanding checkbox for the hosted sailing", () => {
    render(<ConversationForm hostedSailing />);
    expect(
      screen.getByText(/I understand the \$88 Entertainment & Event Fee covers private events only/),
    ).toBeTruthy();
  });

  it("submitting states honestly that nothing was sent, with a request reference", () => {
    const { container } = render(<ConversationForm />);
    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    fireEvent.submit(form as HTMLFormElement);
    const status = screen.getByRole("status");
    expect(status.textContent).toMatch(/SMC-\d{6}/);
    expect(status.textContent).toMatch(/nothing has been sent yet/i);
  });
});

describe("Guide pages — data-driven, pre-filled close", () => {
  it("the Carnival guide renders its sections and ends in the pre-filled form", () => {
    render(
      <MemoryRouter initialEntries={["/cruise-lines/carnival"]}>
        <Routes>
          <Route path="/cruise-lines/:slug" element={<LineGuidePage />} />
        </Routes>
      </MemoryRouter>,
    );
    const text = document.body.textContent ?? "";
    expect(text).toContain("Who it's for");
    expect(text).toContain("Ships and where they go");
    const input = document.querySelector('input[name="trip"]') as HTMLInputElement;
    expect(input.value).toBe("A Carnival cruise");
    // Guides never carry a price.
    expect(text).not.toMatch(/\$\d/);
  });
});

describe("Layout — header nav and sticky mobile bottom bar", () => {
  function renderLayoutAt(path: string) {
    return render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="*" element={<p>Page body</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
  }

  it("header nav carries the corrected five items", () => {
    renderLayoutAt("/");
    const nav = document.querySelector(".site-nav");
    expect(nav).not.toBeNull();
    for (const label of [
      "Cruise Lines",
      "Destinations",
      "Cruise Experiences",
      "Group Cruises",
      "About Sam",
    ]) {
      expect(nav?.textContent).toContain(label);
    }
  });

  it("offers Plan My Cruise on a sales page", () => {
    const { container } = renderLayoutAt("/");
    const bar = container.querySelector(".bottom-bar");
    expect(bar).not.toBeNull();
    expect(bar?.hasAttribute("hidden")).toBe(false);
    expect(bar?.textContent).toContain("Plan My Cruise");
    expect(bar?.textContent).toContain("Any cruise. Any destination.");
  });

  it("stays hidden on the Plan My Cruise page itself", () => {
    const { container } = renderLayoutAt("/reserve");
    const bar = container.querySelector(".bottom-bar");
    expect(bar?.hasAttribute("hidden")).toBe(true);
  });
});
