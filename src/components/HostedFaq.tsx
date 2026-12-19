import { Link } from "react-router-dom";
import {
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
} from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { formatUSD } from "../lib/pricing";

/**
 * The hosted sailing's own FAQ — it lives ONLY on the Group Cruises
 * page, where that product is described (corrected direction: the $88
 * fee machinery belongs on the party cruise's own surfaces, never in
 * agency-wide sales copy). Sales-surface rules still apply here: the
 * fee is never described as holding a cabin, and its refund term is
 * never used in sales copy — it is disclosed before payment on the Fee
 * Disclosures page, the Terms, and this sailing's Reserve step.
 */
const FAQ_ITEMS: { question: string; answer: React.ReactNode }[] = [
  {
    question: "How much do I pay today?",
    answer: (
      <p>
        Nothing on this website. You start a reservation, Sam confirms your itemized total in
        writing, and only then do you pay a deposit. For the 2027 Houston Party Cruise, the
        Carnival deposit is {formatUSD(FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON)} per person, handled
        through Carnival&rsquo;s process.
      </p>
    ),
  },
  {
    question: `What does the ${formatUSD(ENTERTAINMENT_FEE.amount)} Entertainment & Event Fee cover?`,
    answer: (
      <>
        <p>{ENTERTAINMENT_FEE.coversLine}</p>
        <p>
          It is Sam Mac Entertainment&rsquo;s fee for the parties and events themselves — Carnival
          does not charge it, and it is not part of your fare.
        </p>
      </>
    ),
  },
  {
    question: `Is the ${formatUSD(ENTERTAINMENT_FEE.amount)} fee part of my Carnival fare?`,
    answer: (
      <p>
        No — the two are separate charges, and we keep them separate on purpose. Your Carnival
        fare pays for your cabin and the cruise itself. The fee pays only for the private parties
        and events, and it is always shown as its own line before you pay anything.
      </p>
    ),
  },
  {
    question: "Which cabin should I choose?",
    answer: (
      <p>
        Interior is the best value if you plan to be out enjoying the ship. Ocean View adds a
        window, Balcony adds your own private outdoor space, and a Suite adds the most room. Not
        sure? Say so in the planner request below and Sam will match a cabin to how you travel.
      </p>
    ),
  },
  {
    question: "When is the rest due?",
    answer: (
      <p>
        For the 2027 Houston Party Cruise, the balance is due by{" "}
        {formatLongDate(FLAGSHIP_FINAL_PAYMENT_DATE)} — stated up front, before you pay anything.
      </p>
    ),
  },
  {
    question: "How do I get my confirmation?",
    answer: (
      <p>
        Sam completes your reservation with Carnival, and Carnival&rsquo;s official confirmation
        comes to you. Your itemized total from us stays in writing alongside it, so you can check
        every line. Full details and booking live at{" "}
        <a href="https://smecruise.com">SMECruise.com</a>.
      </p>
    ),
  },
  {
    question: "What if I need to cancel or change my trip?",
    answer: (
      <p>
        Tell us as early as you can. Carnival&rsquo;s cancellation terms apply to your fare, and
        the fee terms for hosted sailings are spelled out in the{" "}
        <Link to="/fees">Fee Disclosures</Link> before you pay. We will walk you through exactly
        what applies to your booking, in writing.
      </p>
    ),
  },
];

export function HostedFaq() {
  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item) => (
        <details key={item.question} className="faq-item">
          <summary>{item.question}</summary>
          <div className="faq-answer">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
