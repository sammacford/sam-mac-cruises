/**
 * Deposit-first reservation math.
 *
 * The booking path (WORK-LIST item 9): reserve with a deposit — never the
 * full fare up front — with the final-payment date stated before checkout
 * and the balance shown at every step.
 */

export interface DepositPlan {
  depositPerPerson: number;
  guests: number;
  /** Due at reservation. */
  depositTotal: number;
  /** Itemized grand total for the whole booking. */
  grandTotal: number;
  /** What remains after the deposit. */
  balance: number;
  /** ISO date the balance is due. */
  finalPaymentDate: string;
}

export function buildDepositPlan(args: {
  depositPerPerson: number;
  guests: number;
  grandTotal: number;
  finalPaymentDate: string;
}): DepositPlan {
  const { depositPerPerson, guests, grandTotal, finalPaymentDate } = args;
  if (!Number.isInteger(guests) || guests < 1) {
    throw new Error("guests must be a positive whole number");
  }
  if (depositPerPerson < 0 || grandTotal < 0) {
    throw new Error("amounts must be non-negative");
  }
  const depositTotal = depositPerPerson * guests;
  if (depositTotal > grandTotal) {
    throw new Error("deposit cannot exceed the total");
  }
  return {
    depositPerPerson,
    guests,
    depositTotal,
    grandTotal,
    balance: grandTotal - depositTotal,
    finalPaymentDate,
  };
}

/** The reservation flow's steps, in order. The flow ends with a named-agent follow-up, never a dead end. */
export const RESERVATION_STEPS = [
  { id: "cabin", label: "Choose your cabin" },
  { id: "travelers", label: "Traveler details" },
  { id: "review", label: "Review your itemized total" },
  { id: "deposit", label: "Reserve with your deposit" },
  { id: "confirmed", label: "Confirmed — your agent follows up" },
] as const;

export type ReservationStepId = (typeof RESERVATION_STEPS)[number]["id"];
