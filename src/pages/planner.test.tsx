import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { TalkPlanner } from "../components/TalkPlanner";
import { CURATED_OPTIONS, OPTION_CONFIRMATION_LINE, type CruiseOption } from "../data/options";
import { matchOptions, parseBudget, parseMonth, parseTravelers } from "../lib/planner";

/**
 * Talk-to-It Planner pins (Sam's order, Dec 19, 2026). The honesty
 * architecture is the product:
 *  - options come only from the curated catalog, and every catalog
 *    entry carries a source and a verified date
 *  - a price exists only on a verified entry, with its conditions
 *  - budget filters and explains but never fabricates a fare — an
 *    option with no verified fare is never priced or budget-excluded
 *  - every produced option carries the confirmation line
 *  - when nothing matches, the planner says so plainly and offers the
 *    sourcing handoff as a feature
 *  - no countdowns or scarcity anywhere in the planner
 */

describe("planner parsing — reading the visitor's answers", () => {
  it("reads budgets in the shapes people actually type", () => {
    expect(parseBudget("$2,000")).toBe(2000);
    expect(parseBudget("2k")).toBe(2000);
    expect(parseBudget("under 1500")).toBe(1500);
    expect(parseBudget("about $3,500 total")).toBe(3500);
    expect(parseBudget("no idea yet")).toBeNull();
  });

  it("reads traveler counts, digits and words", () => {
    expect(parseTravelers("2 adults")).toBe(2);
    expect(parseTravelers("family of five")).toBe(5);
    expect(parseTravelers("just me")).toBeNull();
  });

  it("reads a target month and year", () => {
    expect(parseMonth("September 2027")).toEqual({ year: 2027, month: 9 });
    expect(parseMonth("next summer")).toBeNull();
  });
});

describe("the catalog itself — every entry verified, prices only when verified", () => {
  it("every entry carries a source and a verified date", () => {
    expect(CURATED_OPTIONS.length).toBeGreaterThan(0);
    for (const option of CURATED_OPTIONS) {
      expect(option.price.source.length).toBeGreaterThan(0);
      expect(option.price.verifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (option.price.kind === "verified") {
        expect(option.price.perPerson).toBeGreaterThan(0);
        expect(option.price.conditions.length).toBeGreaterThan(0);
        expect(option.price.basis.length).toBeGreaterThan(0);
      }
    }
  });

  it("the launch option — the hosted party cruise — publishes no fare", () => {
    const flagship = CURATED_OPTIONS.find((o) => o.id === "2027-houston-party-cruise");
    expect(flagship).toBeDefined();
    expect(flagship?.price.kind).toBe("agent-confirmed");
  });
});

describe("matchOptions — matching without inventing", () => {
  const base = { destination: "", timing: "", travelers: 2, budgetTotal: null };

  it("matches the hosted sailing for Cozumel, the Caribbean, and Galveston", () => {
    for (const destination of ["Cozumel", "a Caribbean party cruise", "from Galveston"]) {
      const result = matchOptions(CURATED_OPTIONS, { ...base, destination });
      expect(result.matches.map((m) => m.option.id)).toContain("2027-houston-party-cruise");
    }
  });

  it("says nothing matches Alaska — and names the exclusion honestly", () => {
    const result = matchOptions(CURATED_OPTIONS, { ...base, destination: "Alaska glaciers" });
    expect(result.matches).toHaveLength(0);
    expect(result.excluded).toHaveLength(1);
    expect(result.excluded[0].reason).toContain("Alaska");
  });

  it("a named month is a hard filter — the catalog's dates are facts", () => {
    const sept = matchOptions(CURATED_OPTIONS, { ...base, timing: "September 2027" });
    expect(sept.matches).toHaveLength(1);
    const march = matchOptions(CURATED_OPTIONS, { ...base, timing: "March 2027" });
    expect(march.matches).toHaveLength(0);
  });

  it("budget never prices an unverified option and never excludes it", () => {
    const result = matchOptions(CURATED_OPTIONS, { ...base, budgetTotal: 500 });
    expect(result.matches).toHaveLength(1);
    const note = result.matches[0].notes.join(" ");
    expect(note).toContain("can't honestly measure it against your $500 budget");
    expect(note).not.toMatch(/fare is|fare works out/i);
  });

  it("budget filters a verified fare with the math shown — and excludes over-budget honestly", () => {
    const verified: CruiseOption = {
      id: "fixture-verified",
      title: "Fixture Sailing",
      line: "Fixture Line",
      ship: "Fixture Ship",
      departDate: "2027-06-05",
      returnDate: "2027-06-12",
      nights: 7,
      departurePort: "Miami, Florida",
      destination: "Eastern Caribbean",
      portsOfCall: ["St. Thomas"],
      summary: "A test fixture.",
      price: {
        kind: "verified",
        perPerson: 900,
        basis: "per person, double occupancy, before taxes & port fees",
        source: "Fixture Line agent portal",
        verifiedDate: "2026-12-19",
        conditions: "Fixture conditions.",
      },
    };
    const inside = matchOptions([verified], { ...base, destination: "Caribbean", budgetTotal: 2000 });
    expect(inside.matches).toHaveLength(1);
    expect(inside.matches[0].notes.join(" ")).toContain("inside your $2,000 budget");

    const over = matchOptions([verified], { ...base, destination: "Caribbean", budgetTotal: 1000 });
    expect(over.matches).toHaveLength(0);
    expect(over.excluded[0].reason).toContain("over the $1,000 budget");
  });
});

describe("TalkPlanner — the conversation", () => {
  function answer(text: string) {
    const input = screen.getByLabelText(/Your answer/);
    fireEvent.change(input, { target: { value: text } });
    fireEvent.click(screen.getByRole("button", { name: /^send$/i }));
  }

  it("opens by asking where the visitor wants to go, and shows no voice button without speech support", () => {
    render(
      <MemoryRouter>
        <TalkPlanner />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Tell me where you want to go/)).toBeTruthy();
    // jsdom has no SpeechRecognition — the mic control must not render
    // as a dead button where the platform doesn't support it.
    expect(screen.queryByRole("button", { name: /speak your answer/i })).toBeNull();
  });

  it("walks the four questions and produces the verified option, confirmation line attached", () => {
    render(
      <MemoryRouter>
        <TalkPlanner />
      </MemoryRouter>,
    );
    answer("Cozumel");
    expect(screen.getByText(/When are you thinking/)).toBeTruthy();
    answer("September 2027");
    answer("2");
    answer("$3,000");
    const text = document.body.textContent ?? "";
    expect(text).toContain("2027 Houston Party Cruise");
    expect(text).toContain(OPTION_CONFIRMATION_LINE);
    // No fare was invented for the unverified option — the only dollar
    // figure on the card is the visitor's own budget, echoed honestly.
    expect(text).toContain("can't honestly measure it against your $3,000 budget");
    expect(text).not.toContain("Verified fare");
    // No scarcity machinery anywhere.
    expect(text).not.toMatch(/selling out|only \d+ left|act fast|hurry/i);
  });

  it("when nothing matches, it says so plainly and offers the sourcing handoff as a feature", () => {
    render(
      <MemoryRouter>
        <TalkPlanner />
      </MemoryRouter>,
    );
    answer("Alaska");
    answer("June 2027");
    answer("4");
    answer("$6,000");
    const text = document.body.textContent ?? "";
    expect(text).toContain("I don't have a verified sailing that matches that yet");
    expect(text).toContain("Sam will source this personally and reply in writing");
    // The handoff collects contact + reply preference…
    fireEvent.change(screen.getByLabelText(/Your name/), { target: { value: "Test Traveler" } });
    fireEvent.change(screen.getByLabelText(/Email or phone/), {
      target: { value: "test@example.com" },
    });
    expect(screen.getByLabelText(/How should Sam reply/)).toBeTruthy();
    // …and lands through the same honest plumbing as the form.
    const form = document.querySelector(".planner-contact") as HTMLFormElement;
    fireEvent.submit(form);
    const status = screen.getByRole("status");
    expect(status.textContent).toMatch(/SMC-\d{6}/);
    expect(status.textContent).toMatch(/nothing has been sent yet/i);
    expect(status.textContent).toContain("Sam will source this personally and reply in writing.");
  });
});
