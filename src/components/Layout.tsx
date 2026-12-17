import { Link, Outlet } from "react-router-dom";
import { AGENCY } from "../data/site";

/**
 * Site frame. Category rule: a real phone number in the header and the
 * footer, and no page more than one tap from a phone number or a contact
 * form. Visual design comes after the team consultation — this is
 * structure only.
 */
export function Layout() {
  return (
    <div className="site-frame">
      <header className="site-header">
        <Link to="/" className="brand">
          {AGENCY.name}
        </Link>
        <nav aria-label="Main">
          <Link to="/search">Find a Cruise</Link>
          <Link to="/flagship">2027 Houston Party Cruise</Link>
          <Link to="/about">Why Book With Us</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <a className="header-phone" href={AGENCY.phoneHref}>
          Call {AGENCY.phoneDisplay}
        </a>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <section aria-label="Contact">
          <p>
            <strong>{AGENCY.name}</strong> — {AGENCY.homeBase}
          </p>
          <p>
            Call us: <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a> ·{" "}
            <Link to="/contact">Send a message</Link>
          </p>
        </section>
        <nav aria-label="Legal">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/fees">Fee Disclosures</Link>
        </nav>
        {/* Seller-of-travel / agency disclosure lines render here once the
            Phase 0 credentials (WORK-LIST item 2) are settled. Nothing is
            displayed until the agency actually holds it. */}
        <p className="footer-note">
          Cruise fares are per person based on double occupancy unless stated otherwise. Final
          pricing is confirmed by your agent before any payment is taken.
        </p>
      </footer>
    </div>
  );
}
