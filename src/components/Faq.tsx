import { Link } from "react-router-dom";
import {
  AGENCY,
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
} from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { formatUSD } from "../lib/pricing";

/**
 * The FAQ set (DESIGN-DIRECTION.md — ChatGPT's set, adopted, plus the
 * call-or-message entry). The last entry replaced "Why is there no phone
 * number?" on Dec 19, 2026, when Sam ordered the agency's business line
 * onto the site: it states truthfully that Samo, Sam's AI assistant,
 * answers that line — it never claims a human does. Sales-surface rules
 * apply: the fee's refund term is never used here — it lives on the
 * pre-payment disclosure surfaces (Fee Disclosures, Terms, Reserve) —
 * and the fee is never described as holding a cabin.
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
        sure? Pick &ldquo;Not sure — let Sam recommend&rdquo; on the reservation form and Sam will
        match a cabin to how you travel.
      </p>
    ),
  },
  {
    question: "When is the rest due?",
    answer: (
      <p>
        For the 2027 Houston Party Cruise, the balance is due by{" "}
        {formatLongDate(FLAGSHIP_FINAL_PAYMENT_DATE)} — stated up front, before you pay anything.
        Other sailings carry their own final-payment date, which Sam confirms in writing with your
        quote.
      </p>
    ),
  },
  {
    question: "How do I get my confirmation?",
    answer: (
      <p>
        Sam completes your reservation with the cruise line, and the cruise line&rsquo;s official
        confirmation comes to you. Your itemized total from us stays in writing alongside it, so
        you can check every line.
      </p>
    ),
  },
  {
    question: "Can you book other cruises besides the flagship?",
    answer: (
      <p>
        Yes. The flagship is our own hosted sailing, but Sam Mac Cruises books cruises across the
        major lines. Send a message with where you want to go and we will price it by hand and
        confirm it in writing.
      </p>
    ),
  },
  {
    question: "What if I need to cancel or change my trip?",
    answer: (
      <p>
        Tell us as early as you can. The cruise line&rsquo;s cancellation terms apply to your fare,
        and the fee terms for hosted sailings are spelled out in the{" "}
        <Link to="/fees">Fee Disclosures</Link> before you pay. We will walk you through exactly
        what applies to your booking, in writing.
      </p>
    ),
  },
  {
    question: "Can I call instead of messaging?",
    answer: (
      <p>
        Yes — call <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a>. That line is answered by
        Samo, Sam&rsquo;s AI assistant: it answers questions about the cruise and takes a message
        for Sam. If you&rsquo;d rather have everything in writing, the message form works just as
        well — Sam replies personally, within one business day, with your quote and next steps in
        writing, so nothing about your trip gets lost or misremembered.
      </p>
    ),
  },
];

export function Faq() {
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
