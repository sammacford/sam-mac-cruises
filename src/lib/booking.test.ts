import { describe, expect, it } from "vitest";
import { buildDepositPlan, RESERVATION_STEPS } from "./booking";

describe("buildDepositPlan", () => {
  it("splits a total into deposit due now and balance due by the final-payment date", () => {
    const plan = buildDepositPlan({
      depositPerPerson: 150,
      guests: 2,
      grandTotal: 1216,
      finalPaymentDate: "2027-05-22",
    });
    expect(plan.depositTotal).toBe(300);
    expect(plan.balance).toBe(916);
    expect(plan.finalPaymentDate).toBe("2027-05-22");
  });

  it("rejects a deposit larger than the total", () => {
    expect(() =>
      buildDepositPlan({ depositPerPerson: 500, guests: 2, grandTotal: 900, finalPaymentDate: "2027-05-22" }),
    ).toThrow();
  });
});

describe("RESERVATION_STEPS", () => {
  it("ends with the agent follow-up, never a dead end", () => {
    const last = RESERVATION_STEPS[RESERVATION_STEPS.length - 1];
    expect(last.id).toBe("confirmed");
    expect(last.label).toContain("agent follows up");
  });
});
