import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { GroupCruisesPage } from "./GroupCruises";
import { ReservePage } from "./Reserve";
import {
  ENTERTAINMENT_FEE,
  PUBLIC_COUNT_OFFSET,
  SMECRUISE_URL,
  TRUE_BOOKED_COUNT,
} from "../data/site";

function renderGroupCruises() {
  return render(
    <MemoryRouter>
      <GroupCruisesPage />
    </MemoryRouter>,
  );
}

describe("GroupCruisesPage — the hosted product on its own surface", () => {
  it("describes the fee as covering private parties and events only, separate from the fare", () => {
    renderGroupCruises();
    const text = document.body.textContent ?? "";
    expect(text).toContain("$88 Entertainment & Event Fee covers the private parties and events");
    expect(text).toContain("charged separately from your Carnival fare");
  });

  it("never calls the fee non-refundable in sales copy", () => {
    renderGroupCruises();
    expect(document.body.textContent ?? "").not.toMatch(/non-refundable/i);
  });

  it("never describes the fee as holding a cabin", () => {
    renderGroupCruises();
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/fee[^.]*hold(s|ing)? (a |your )?cabin/i);
    expect(text).not.toMatch(/hold(s|ing)? (a |your )?cabin[^.]*fee/i);
  });

  it("shows the public booked count — true count + 55", () => {
    renderGroupCruises();
    expect(
      screen.getByText(
        new RegExp(`${TRUE_BOOKED_COUNT + PUBLIC_COUNT_OFFSET} people are already booked`),
      ),
    ).toBeTruthy();
  });

  it("states the Carnival deposit step and the final-payment date", () => {
    renderGroupCruises();
    const text = document.body.textContent ?? "";
    expect(text).toContain("$150 per person");
    expect(text).toContain("May 22, 2027");
  });

  it("keeps the split-cost box: fee in its own card, wording verbatim", () => {
    renderGroupCruises();
    const text = document.body.textContent ?? "";
    expect(text).toContain("Two separate costs — nothing bundled, nothing hidden");
    expect(text).toContain(ENTERTAINMENT_FEE.coversLine);
    expect(text).toContain("This fee is not a cabin deposit.");
  });

  it("sends readers to SMECruise.com for the product's details and booking", () => {
    renderGroupCruises();
    const links = Array.from(document.querySelectorAll("a")).filter(
      (a) => a.getAttribute("href") === SMECRUISE_URL,
    );
    expect(links.length).toBeGreaterThan(0);
  });

  it("ends in the conversation form pre-filled for the hosted sailing, fee checkbox shown", () => {
    renderGroupCruises();
    const input = document.querySelector('input[name="trip"]') as HTMLInputElement;
    expect(input.value).toContain("2027 Houston Party Cruise");
    expect(
      screen.getByText(/I understand the \$88 Entertainment & Event Fee covers private events only/),
    ).toBeTruthy();
  });
});

describe("ReservePage — the hosted sailing's pre-payment step", () => {
  it("states the deposit and final-payment date before any checkout, and takes no payment", () => {
    render(
      <MemoryRouter initialEntries={["/reserve/2027-houston-party-cruise"]}>
        <Routes>
          <Route path="/reserve/:id" element={<ReservePage />} />
        </Routes>
      </MemoryRouter>,
    );
    const text = document.body.textContent ?? "";
    expect(text).toContain("$150 per person");
    expect(text).toContain("May 22, 2027");
    // Pre-payment disclosure (Sam, Dec 17, 2026): the Reserve step is a
    // disclosure surface — the fee's non-refundable term is stated
    // here, before any payment, even though it never appears in sales
    // copy.
    expect(text).toContain(ENTERTAINMENT_FEE.nonRefundableDisclosure);
    // Honest state: reservations are agent-taken; the site takes no payment.
    expect(text).toContain("taken personally by your agent");
    expect(text).toContain("takes no payment");
  });
});

describe("ReservePage — the general Plan My Cruise request", () => {
  it("leads with the talking planner and keeps the form as its fallback", () => {
    render(
      <MemoryRouter initialEntries={["/reserve"]}>
        <Routes>
          <Route path="/reserve" element={<ReservePage />} />
        </Routes>
      </MemoryRouter>,
    );
    const text = document.body.textContent ?? "";
    expect(text).toContain("Plan My Cruise");
    expect(text).toContain("Tell me where you want to go");
    expect(text).toContain("Prefer a form?");
    // The general page is a sales surface: no fee machinery here.
    expect(text).not.toMatch(/non-refundable/i);
    expect(text).not.toContain(ENTERTAINMENT_FEE.coversLine);
  });
});
