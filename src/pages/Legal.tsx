import { AGENCY, ENTERTAINMENT_FEE } from "../data/site";

/**
 * Legal pages (WORK-LIST item 13) — STRUCTURE ONLY.
 *
 * The final terms, privacy text, and seller-of-travel / agency disclosures
 * are written once the Phase 0 credentials (item 2) are settled, because
 * the disclosures depend on the credential arrangement. These pages carry
 * the settled facts and clearly-marked slots for that text; they are part
 * of the pre-launch gate (item 14: no placeholder text ships).
 */

export function TermsPage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p>
        {AGENCY.name} is a travel agency. When you book through us, your cruise contract is with
        the cruise line; our role is to arrange, advise, and look after your reservation.
      </p>
      <p>{ENTERTAINMENT_FEE.nonRefundableDisclosure}</p>
      <p>
        [Final terms text is written at the launch gate, once the agency's credential arrangement
        is settled — including deposit, final-payment, and cancellation terms stated in full.]
      </p>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>
        We collect only what we need to price, book, and service your cruise — your name, contact
        details, and traveler information the cruise line requires — and we never sell your
        information.
      </p>
      <p>
        [Final privacy text is written at the launch gate, covering retention, sharing with cruise
        lines and payment processors, and your choices.]
      </p>
    </>
  );
}

export function FeeDisclosuresPage() {
  return (
    <>
      <h1>Fee Disclosures</h1>
      <section aria-label="Entertainment and event fee">
        <h2>Entertainment &amp; Event Fee — hosted group sailings</h2>
        <p>{ENTERTAINMENT_FEE.coversLine}</p>
        <p>{ENTERTAINMENT_FEE.nonRefundableDisclosure}</p>
        <p>
          {AGENCY.name} is responsible only for that fee. Your cruise fare, taxes, and port fees
          are charged by the cruise line and are always itemized separately before you pay.
        </p>
      </section>
      <section aria-label="Agency fees">
        <h2>Agency fees</h2>
        <p>
          If any agency service fee ever applies to a booking, it is named and itemized in writing
          before any payment is taken. There are no hidden fees on this site.
        </p>
        <p>
          [Seller-of-travel and agency disclosure lines are added here — and in the footer — once
          the agency's credentials are held.]
        </p>
      </section>
    </>
  );
}
