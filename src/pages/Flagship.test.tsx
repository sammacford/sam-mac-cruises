import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { FlagshipPage } from "./Flagship";
import { ReservePage } from "./Reserve";
import { ENTERTAINMENT_FEE, PUBLIC_COUNT_OFFSET, TRUE_BOOKED_COUNT } from "../data/site";

function renderFlagship() {
  return render(
    <MemoryRouter>
      <FlagshipPage />
    </MemoryRouter>,
  );
}

describe("FlagshipPage — the $88 fee wording rules", () => {
  it("describes the fee as covering private parties and events only, separate from the fare", () => {
    renderFlagship();
    const text = document.body.textContent ?? "";
    expect(text).toContain("$88 Entertainment & Event Fee covers the private parties and events");
    expect(text).toContain("charged separately from your Carnival fare");
  });

  it("never calls the fee non-refundable in sales copy", () => {
    renderFlagship();
    expect(document.body.textContent ?? "").not.toMatch(/non-refundable/i);
  });

  it("never describes the fee as holding a cabin", () => {
    renderFlagship();
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/fee[^.]*hold(s|ing)? (a |your )?cabin/i);
    expect(text).not.toMatch(/hold(s|ing)? (a |your )?cabin[^.]*fee/i);
  });

  it("shows the public booked count — true count + 55", () => {
    renderFlagship();
    expect(screen.getByText(new RegExp(`${TRUE_BOOKED_COUNT + PUBLIC_COUNT_OFFSET} people are already booked`))).toBeTruthy();
  });

  it("states the Carnival deposit step and the final-payment date", () => {
    renderFlagship();
    const text = document.body.textContent ?? "";
    expect(text).toContain("$150 per person");
    expect(text).toContain("May 22, 2027");
  });
});

describe("ReservePage — flagship deposit shell", () => {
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
    // Pre-payment disclosure (Sam, Dec 17, 2026): the Reserve flow is a
    // disclosure surface — the fee's non-refundable term is stated here,
    // before any payment, even though it never appears in sales copy.
    expect(text).toContain(ENTERTAINMENT_FEE.nonRefundableDisclosure);
    // Shell honesty: reservations are taken by the agent until credentials land.
    expect(text).toContain("booking credentials are in place");
  });
});
