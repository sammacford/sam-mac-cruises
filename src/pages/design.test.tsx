import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Layout } from "../components/Layout";
import { MessageForm } from "../components/MessageForm";
import { ReservationCard } from "../components/ReservationCard";
import { AGENCY, ENTERTAINMENT_FEE } from "../data/site";
import { HomePage } from "./Home";
import { FlagshipPage } from "./Flagship";

/**
 * Phase 2 design pins (DESIGN-DIRECTION.md). The site-rules suite pins
 * Sam's copy rules on every route; this suite pins the design's own
 * promises: the flagship-led hero with Claude's reservation card, the
 * split-cost transparency box, dollar-free cabin cards, the honest
 * call-or-message FAQ, the fee-understanding checkbox, and the sticky bar.
 */

function renderHome() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

describe("Home — the design direction, in order", () => {
  it("hero is the flagship, with the reservation card and its price-size promise", () => {
    renderHome();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "2027 Houston Party Cruise",
    );
    expect(screen.getByRole("button", { name: /start my reservation/i })).toBeTruthy();
    expect(screen.getByText("Your total, confirmed in writing before you pay")).toBeTruthy();
    // The stepper's live value (the message form's select shows the same words).
    expect(screen.getByText("2 travelers", { selector: ".stepper-value" })).toBeTruthy();
  });

  it("runs no countdown (the direction bans countdowns outright)", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/days until we sail|sails in \d+ days/i);
  });

  it("sections land in the direction's order", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    const order = [
      "Named Houston Advisor",
      "Two separate costs",
      "Choose your cabin",
      "Four steps, no surprises",
      "Plan your cruise with Sam Mac.",
      "More ways to sail",
      "Can I call instead of messaging?",
      "Tell Sam where you want to go",
    ];
    const positions = order.map((marker) => text.indexOf(marker));
    for (const pos of positions) expect(pos).toBeGreaterThan(-1);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("the trust strip carries the three adopted points", () => {
    renderHome();
    for (const point of [
      "Named Houston Advisor",
      "Agent-Confirmed Pricing",
      "Deposit-First Options",
    ]) {
      expect(screen.getAllByText(point).length).toBeGreaterThan(0);
    }
  });

  it("the split-cost box keeps the fee in its own card, wording verbatim", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    expect(text).toContain("Two separate costs — nothing bundled, nothing hidden");
    expect(text).toContain(ENTERTAINMENT_FEE.coversLine);
    expect(text).toContain("This fee is not a cabin deposit.");
  });

  it("cabin cards offer the recommend option and never show a fare", () => {
    const { container } = renderHome();
    const grid = container.querySelector(".cabin-grid");
    expect(grid).not.toBeNull();
    const text = grid?.textContent ?? "";
    expect(text).toContain("Not sure — let Sam recommend");
    expect(text).toContain("Price confirmed by your agent");
    expect(text).not.toMatch(/\$\d/);
  });

  it("Meet Sam carries the honest box — true statements only, no borrowed badges", () => {
    renderHome();
    const text = document.body.textContent ?? "";
    expect(text).toContain("Plan your cruise with Sam Mac.");
    expect(text).toContain("we don’t hold industry accreditations yet");
    expect(text).toContain("the cruise line holds your booking");
  });
});

describe("ReservationCard — the travelers stepper", () => {
  it("defaults to 2 travelers and steps between 1 and 12", () => {
    render(
      <MemoryRouter>
        <ReservationCard />
      </MemoryRouter>,
    );
    expect(screen.getByText("2 travelers")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /one more traveler/i }));
    expect(screen.getByText("3 travelers")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /one fewer traveler/i }));
    fireEvent.click(screen.getByRole("button", { name: /one fewer traveler/i }));
    expect(screen.getByText("1 traveler")).toBeTruthy();
    expect(
      (screen.getByRole("button", { name: /one fewer traveler/i }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });
});

describe("MessageForm — flagship fee-understanding checkbox + honest submit", () => {
  it("shows the settled fee-understanding checkbox while the flagship is selected", () => {
    render(<MessageForm />);
    expect(
      screen.getByText(/I understand the \$88 Entertainment & Event Fee covers private events only/),
    ).toBeTruthy();
  });

  it("submitting states honestly that nothing was sent, with a request reference", () => {
    const { container } = render(<MessageForm />);
    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    fireEvent.submit(form as HTMLFormElement);
    const status = screen.getByRole("status");
    expect(status.textContent).toMatch(/SMC-\d{6}/);
    expect(status.textContent).toMatch(/nothing has been sent yet/i);
  });
});

describe("FlagshipPage — the design system applied", () => {
  it("carries the reservation card, split-cost box, and cabin cards", () => {
    render(
      <MemoryRouter>
        <FlagshipPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole("button", { name: /start my reservation/i })).toBeTruthy();
    const text = document.body.textContent ?? "";
    expect(text).toContain("Two separate costs — nothing bundled, nothing hidden");
    expect(text).toContain("Not sure — let Sam recommend");
    expect(text).not.toMatch(/days until we sail/i);
  });

  it("carries the call line beside the reservation card, answered-by-Samo wording intact", () => {
    render(
      <MemoryRouter>
        <FlagshipPage />
      </MemoryRouter>,
    );
    const text = document.body.textContent ?? "";
    // The call line sits with the reservation card in the hero, ahead of
    // the booked count, and says plainly who answers the line.
    const cardAt = text.indexOf("Start my reservation");
    const callAt = text.indexOf(AGENCY.phoneDisplay);
    const countAt = text.indexOf("people are already booked");
    expect(cardAt).toBeGreaterThan(-1);
    expect(callAt).toBeGreaterThan(cardAt);
    expect(callAt).toBeLessThan(countAt);
    expect(text).toContain("Samo, Sam’s AI assistant, answers that line");
  });
});

describe("Layout — sticky mobile bottom bar", () => {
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

  it("offers Reserve your spot on a sales page", () => {
    const { container } = renderLayoutAt("/");
    const bar = container.querySelector(".bottom-bar");
    expect(bar).not.toBeNull();
    expect(bar?.hasAttribute("hidden")).toBe(false);
    expect(bar?.textContent).toContain("Reserve your spot");
  });

  it("stays hidden on the reserve flow itself", () => {
    const { container } = renderLayoutAt("/reserve/2027-houston-party-cruise");
    const bar = container.querySelector(".bottom-bar");
    expect(bar?.hasAttribute("hidden")).toBe(true);
  });
});
