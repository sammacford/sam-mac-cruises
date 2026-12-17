import { describe, expect, it } from "vitest";
import { formatUSD, itemizeFare } from "./pricing";

describe("itemizeFare", () => {
  it("itemizes fare and taxes per person and in total", () => {
    const total = itemizeFare({ farePerPerson: 400, taxesAndFeesPerPerson: 120, guests: 2 });
    expect(total.items).toHaveLength(2);
    expect(total.perPersonTotal).toBe(520);
    expect(total.grandTotal).toBe(1040);
  });

  it("adds the extra fee as its own named line item", () => {
    const total = itemizeFare({
      farePerPerson: 400,
      taxesAndFeesPerPerson: 120,
      guests: 2,
      extraFeePerPerson: 88,
      extraFeeLabel: "Entertainment & Event Fee",
    });
    const fee = total.items.find((i) => i.label === "Entertainment & Event Fee");
    expect(fee).toMatchObject({ perPerson: 88, total: 176 });
    expect(total.grandTotal).toBe(1040 + 176);
  });

  it("rejects zero guests and negative amounts", () => {
    expect(() => itemizeFare({ farePerPerson: 1, taxesAndFeesPerPerson: 0, guests: 0 })).toThrow();
    expect(() => itemizeFare({ farePerPerson: -5, taxesAndFeesPerPerson: 0, guests: 1 })).toThrow();
  });
});

describe("formatUSD", () => {
  it("formats whole dollars without cents", () => {
    expect(formatUSD(1199)).toBe("$1,199");
    expect(formatUSD(88)).toBe("$88");
  });
});
