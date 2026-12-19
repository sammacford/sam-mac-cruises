import { Link } from "react-router-dom";
import { AGENCY } from "../data/site";

/**
 * The agency FAQ (DESIGN-DIRECTION-CORRECTED-2026-12-19.md): the four
 * questions the agency can stand behind, plus the call-or-message entry
 * (Sam's business line, answered by Samo — stated truthfully, never as
 * a human). The party cruise's own questions — the $88 fee, its deposit
 * step, its final-payment date — live on the Group Cruises page, where
 * that product is described; they are not agency-wide copy.
 */
const FAQ_ITEMS: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Do I pay more than booking direct?",
    answer: (
      <p>
        No. The fare is the cruise line&rsquo;s fare for your sailing and cabin — Sam&rsquo;s pay
        comes from the cruise line, not from a markup on your price. What booking here adds is the
        advisor: every line shopped for you, and your all-in total — fare, taxes and port fees —
        confirmed in writing before you pay a dollar.
      </p>
    ),
  },
  {
    question: "What if I need to change something?",
    answer: (
      <p>
        Message or call Sam as early as you can. The cruise line&rsquo;s change and cancellation
        terms apply to your fare, and Sam will walk you through exactly what applies to your
        booking, in writing, before anything is changed — no surprises and no call-center runaround.
      </p>
    ),
  },
  {
    question: "Who do I call during my trip?",
    answer: (
      <p>
        Sam. Call the agency line at <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a> — Samo,
        Sam&rsquo;s AI assistant, answers and takes messages around the clock, and Sam follows up
        personally. On board, the ship&rsquo;s guest services handle anything that can&rsquo;t
        wait; between the two, you are never on your own.
      </p>
    ),
  },
  {
    question: "How do payments work?",
    answer: (
      <p>
        Your deposit is processed directly with the cruise line — never held in a personal
        account. You reserve with a deposit, and the balance is due by a final-payment date stated
        up front, before you pay anything. Sam confirms the full itemized total in writing first;
        then you decide.
      </p>
    ),
  },
  {
    question: "Can I call instead of messaging?",
    answer: (
      <p>
        Yes — call <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a>. That line is answered by
        Samo, Sam&rsquo;s AI assistant: it answers cruise questions and takes a message for Sam.
        If you&rsquo;d rather have everything in writing, the form works just as well — Sam
        replies personally, within one business day, with your quote and next steps in writing,
        so nothing about your trip gets lost or misremembered. See the{" "}
        <Link to="/fees">Fee Disclosures</Link> for how fees work on hosted sailings.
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
