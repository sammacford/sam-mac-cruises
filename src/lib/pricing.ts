/**
 * Itemized price math.
 *
 * Category rule (competitor study): total-price transparency is the #1
 * judging criterion. Every total on this site is built from named line
 * items — fare, taxes & port fees, and any fee — never a bare number.
 * All amounts are whole US dollars per the hand-verified fare data.
 */

export interface FareInput {
  /** Cruise fare per person. */
  farePerPerson: number;
  /** Taxes and port fees per person. */
  taxesAndFeesPerPerson: number;
  guests: number;
  /**
   * Optional per-person fee charged on top of the fare (for the flagship
   * sailing this is the $88 Entertainment & Event Fee — private parties
   * and events only, separate from the fare).
   */
  extraFeePerPerson?: number;
  extraFeeLabel?: string;
}

export interface LineItem {
  label: string;
  perPerson: number;
  guests: number;
  total: number;
}

export interface ItemizedTotal {
  items: LineItem[];
  perPersonTotal: number;
  grandTotal: number;
}

function assertValid(input: FareInput): void {
  if (!Number.isInteger(input.guests) || input.guests < 1) {
    throw new Error("guests must be a positive whole number");
  }
  for (const [name, value] of Object.entries({
    farePerPerson: input.farePerPerson,
    taxesAndFeesPerPerson: input.taxesAndFeesPerPerson,
    extraFeePerPerson: input.extraFeePerPerson ?? 0,
  })) {
    if (typeof value !== "number" || Number.isNaN(value) || value < 0) {
      throw new Error(`${name} must be a non-negative number`);
    }
  }
}

export function itemizeFare(input: FareInput): ItemizedTotal {
  assertValid(input);
  const items: LineItem[] = [
    {
      label: "Cruise fare",
      perPerson: input.farePerPerson,
      guests: input.guests,
      total: input.farePerPerson * input.guests,
    },
    {
      label: "Taxes & port fees",
      perPerson: input.taxesAndFeesPerPerson,
      guests: input.guests,
      total: input.taxesAndFeesPerPerson * input.guests,
    },
  ];
  if (input.extraFeePerPerson && input.extraFeePerPerson > 0) {
    items.push({
      label: input.extraFeeLabel ?? "Additional fee",
      perPerson: input.extraFeePerPerson,
      guests: input.guests,
      total: input.extraFeePerPerson * input.guests,
    });
  }
  const perPersonTotal = items.reduce((sum, i) => sum + i.perPerson, 0);
  const grandTotal = items.reduce((sum, i) => sum + i.total, 0);
  return { items, perPersonTotal, grandTotal };
}

export function formatUSD(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });
}
