import {
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
} from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { formatUSD } from "../lib/pricing";

/**
 * The split-cost transparency box (DESIGN-DIRECTION.md — all three
 * advisors, adopted whole): the Carnival fare and the $88 Entertainment &
 * Event Fee sit in visually separate blocks, the fee in its own card with
 * a gold border, carrying the settled wording verbatim. The fee is never
 * described as holding a cabin; the cabin is reserved through Carnival's
 * deposit step, stated in the fare block.
 */
export function SplitCostBox() {
  return (
    <div className="split-cost">
      <h3>Two separate costs — nothing bundled, nothing hidden</h3>
      <p>
        On this sailing you deal with two separate charges, from two separate places. Here is
        exactly what each one is.
      </p>
      <div className="split-cost-grid">
        <div className="cost-block">
          <h4>Your Carnival fare</h4>
          <p>
            Your cabin fare plus taxes &amp; port fees, charged through Carnival Cruise
            Line&rsquo;s process and itemized in writing before you pay.
          </p>
          <p>
            You reserve with a deposit of {formatUSD(FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON)} per
            person, handled through Carnival&rsquo;s process. The balance is due by{" "}
            {formatLongDate(FLAGSHIP_FINAL_PAYMENT_DATE)}.
          </p>
        </div>
        <div className="cost-block fee-card">
          <h4>Entertainment &amp; Event Fee</h4>
          <p className="fee-amount">{formatUSD(ENTERTAINMENT_FEE.amount)} per person</p>
          <p>{ENTERTAINMENT_FEE.coversLine}</p>
          <p>
            This fee is not a cabin deposit. Your cabin is reserved through Carnival&rsquo;s
            deposit step, in the fare block beside this one.
          </p>
        </div>
      </div>
    </div>
  );
}
